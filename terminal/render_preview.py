#!/usr/bin/env python3
"""Render terminal/preview.png: the bean-green Terminal.app theme, light and dark.

Usage: python3 render_preview.py [palette.json] [out.png]
"""
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
PALETTE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "palette.json")
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, "preview.png")

MONO = "/System/Library/Fonts/Menlo.ttc"
CJK = "/System/Library/Fonts/Hiragino Sans GB.ttc"
S = 2  # supersample factor


def rgb(c):
    if isinstance(c, (tuple, list)):
        return tuple(int(v) for v in c[:3])
    h = c.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def rgba(c, a=255):
    return rgb(c) + (a,)


def mix(fg, bg, k):
    return tuple(round(f + (b - f) * k) for f, b in zip(rgb(fg), rgb(bg)))


def load(size, bold, cjk):
    path = CJK if cjk else MONO
    index = 0 if cjk or not bold else 1
    return ImageFont.truetype(path, size * S, index=index)


def is_cjk(ch):
    return ord(ch) > 0x2E7F


def runs(s):
    out = []
    for ch in s:
        cj = is_cjk(ch)
        if out and out[-1][1] == cj:
            out[-1][0] += ch
        else:
            out.append([ch, cj])
    return [(t, cj) for t, cj in out]


def text(d, xy, s, fill, size=13, bold=False):
    """Draw a string, using a CJK fallback font for CJK runs."""
    x = xy[0] * S
    y = xy[1] * S
    for part, cj in runs(s):
        f = load(size, bold, cj)
        d.text((x, y), part, font=f, fill=fill)
        x += d.textlength(part, font=f)


# One terminal line: list of (text, role, bold)
PROMPT = [
    ("debris", "green", True),
    ("@debris-MacBook", "fg", False),
    (" ", "fg", False),
    ("~/theme", "blue", True),
    (" % ", "yellow", True),
]

LINES = [
    (PROMPT + [("ls", "fg", False)], "cursor"),
    ([("Documents/   ", "cyan", True), ("Downloads/   ", "cyan", True),
      ("terminal/    ", "cyan", True),
      ("palette.json", "fg", False)], None),
    (PROMPT + [("git status", "fg", False)], None),
    ([("On branch ", "fg", False), ("main", "green", True)], None),
    ([("Changes not staged for commit:", "fg", False)], None),
    ([("        modified:   ", "fg", False), ("client.js", "red", False)], None),
    ([("        modified:   ", "fg", False), ("palette.json", "red", False)], None),
    (PROMPT + [("git diff --stat", "fg", False)], None),
    ([(" client.js    ", "fg", False), ("| 14 ", "green", False), ("++++--", "green", False)], None),
    ([(" palette.json ", "fg", False), ("|  2 ", "green", False), ("++", "green", False)], None),
    ([(" 2 files changed, 16 insertions(+), 8 deletions(-)", "bold", False)], None),
]


def role_color(theme, role):
    if role == "fg":
        return rgba(theme["foreground"])
    if role == "bold":
        return rgba(theme["bold"])
    return rgba(theme["ansi"][role])


def draw_window(canvas, origin, size, theme):
    x, y = origin
    w, h = size
    bg = theme["background"]
    fg = theme["foreground"]

    # soft shadow
    shadow = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle([(x + 2) * S, (y + 8) * S, (x + w + 2) * S, (y + h + 8) * S],
                         radius=14 * S, fill=(20, 30, 18, 40))
    shadow = shadow.filter(ImageFilter.GaussianBlur(7 * S))
    canvas.alpha_composite(shadow)

    d = ImageDraw.Draw(canvas)
    d.rounded_rectangle([x * S, y * S, (x + w) * S, (y + h) * S], radius=14 * S, fill=rgba(bg))

    # title bar
    bar = mix(fg, bg, 0.92)
    d.rounded_rectangle([x * S, y * S, (x + w) * S, (y + 34) * S], radius=14 * S, fill=rgba(bar))
    d.rectangle([x * S, (y + 20) * S, (x + w) * S, (y + 34) * S], fill=rgba(bar))

    for i, c in enumerate(["#F26B5E", "#F6BE4F", "#62C554"]):
        cx = x + 16 + i * 14
        d.ellipse([cx * S, (y + 12) * S, (cx + 10) * S, (y + 22) * S], fill=rgba(c))

    title = theme["name"] + " — Terminal"
    # measure the mixed-script title, then center it
    tw = sum(d.textlength(part, font=load(11, True, cj)) for part, cj in runs(title)) / S
    tx = x + (w - tw) / 2
    xoff = 0.0
    for part, cj in runs(title):
        f = load(11, True, cj)
        d.text(((tx + xoff) * S, (y + 10) * S), part, font=f, fill=rgba(mix(fg, bg, 0.35)))
        xoff += d.textlength(part, font=f) / S

    # terminal content
    left = x + 18
    top = y + 50
    lh = 19
    for idx, (line_runs, cursor) in enumerate(LINES):
        cx = left
        for s, role, bold in line_runs:
            f = load(14, bold, False)
            d.text((cx * S, (top + idx * lh) * S), s, font=f, fill=role_color(theme, role))
            cx += d.textlength(s, font=f) / S
        if cursor:
            f = load(14, True, False)
            d.rounded_rectangle([cx * S, (top + idx * lh + 1) * S,
                                 (cx + 8) * S, (top + idx * lh + 16) * S],
                                radius=2 * S, fill=rgba(theme["cursor"]))

    # swatches
    order = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white",
             "brightBlack", "brightRed", "brightGreen", "brightYellow",
             "brightBlue", "brightMagenta", "brightCyan", "brightWhite"]
    sw, gap = 30, 6
    sx = x + 18
    sy = y + h - 96
    for row in range(2):
        for i, role in enumerate(order[row * 8:(row + 1) * 8]):
            bx = sx + i * (sw + gap)
            by = sy + row * (sw + gap)
            d.rounded_rectangle([bx * S, by * S, (bx + sw) * S, (by + sw) * S],
                                radius=5 * S, fill=rgba(theme["ansi"][role]),
                                outline=rgba(mix(fg, bg, 0.25)), width=S)
            text(d, (bx + 1, by + sw + 1), theme["ansi"][role][1:], rgba(mix(fg, bg, 0.45)), size=7)
    # background / foreground / cursor legend
    lx = sx + 8 * (sw + gap) + 18
    for i, (label, color) in enumerate([("bg", bg), ("fg", fg), ("cursor", theme["cursor"])]):
        bx = lx + i * 62
        d.rounded_rectangle([bx * S, sy * S, (bx + sw) * S, (sy + sw) * S], radius=5 * S,
                            fill=rgba(color), outline=rgba(mix(fg, bg, 0.25)), width=S)
        text(d, (bx, sy + sw + 1), label, rgba(mix(fg, bg, 0.45)), size=8)


def main():
    palette = json.load(open(PALETTE, encoding="utf-8"))
    W, H = 1080, 700
    canvas = Image.new("RGBA", (W * S, H * S), (243, 245, 239, 255))
    d = ImageDraw.Draw(canvas)
    d.rectangle([0, 0, W * S, 148 * S], fill=(234, 238, 229, 255))

    text(d, (26, 24), "豆沙绿 · macOS Terminal.app", (52, 66, 46), size=26, bold=True)
    text(d, (26, 64), "light  #E9F1E0 / #1E2B19   ·   dark  #10150D / #DCEAD3   ·   Menlo 14",
         (108, 122, 100), size=12)
    text(d, (26, 94), "Higher-contrast light palette: body text 12.8:1, every ANSI color ≥5.4:1, brights ≥7:1.",
         (108, 122, 100), size=11)

    draw_window(canvas, (28, 150), (496, 420), palette["light"])
    draw_window(canvas, (556, 150), (496, 420), palette["dark"])

    text(d, (28, 598), "豆沙绿.terminal — light, default & startup profile", (108, 122, 100), size=11)
    text(d, (556, 598), "豆沙绿·暗.terminal — dark companion, one click away", (108, 122, 100), size=11)

    canvas = canvas.resize((W, H), Image.LANCZOS).convert("RGB")
    canvas.save(OUT)
    print("wrote", OUT)


if __name__ == "__main__":
    main()
