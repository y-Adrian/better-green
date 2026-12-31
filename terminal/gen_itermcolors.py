#!/usr/bin/env python3
"""Generate iTerm2 .itermcolors presets from palette.json.

Usage: python3 gen_itermcolors.py [palette.json]
Writes 豆沙绿.itermcolors and 豆沙绿·暗.itermcolors next to the palette.
"""
import json
import os
import plistlib
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PALETTE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "palette.json")

ANSI_ORDER = [
    "black", "red", "green", "yellow", "blue", "magenta", "cyan", "white",
    "brightBlack", "brightRed", "brightGreen", "brightYellow",
    "brightBlue", "brightMagenta", "brightCyan", "brightWhite",
]


def rgb(hex_color):
    h = hex_color.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))


def entry(hex_color):
    r, g, b = rgb(hex_color)
    return {
        "Alpha Component": 1.0,
        "Blue Component": b,
        "Color Space": "sRGB",
        "Green Component": g,
        "Red Component": r,
    }


def main():
    palette = json.load(open(PALETTE, encoding="utf-8"))
    for variant in ("light", "dark"):
        p = palette[variant]
        theme = {
            "Ansi %d Color" % i: entry(p["ansi"][role])
            for i, role in enumerate(ANSI_ORDER)
        }
        theme["Background Color"] = entry(p["background"])
        theme["Foreground Color"] = entry(p["foreground"])
        theme["Bold Color"] = entry(p["bold"])
        theme["Cursor Color"] = entry(p["cursor"])
        theme["Cursor Text Color"] = entry(p["cursorText"])
        theme["Selection Color"] = entry(p["selection"])
        theme["Selected Text Color"] = entry(p["selectionText"])
        theme["Link Color"] = entry(p["ansi"]["blue"])
        out = os.path.join(HERE, p["name"] + ".itermcolors")
        with open(out, "wb") as fh:
            plistlib.dump(theme, fh, fmt=plistlib.FMT_XML)
        print("wrote", out)


if __name__ == "__main__":
    main()
