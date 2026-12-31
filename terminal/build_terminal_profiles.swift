import AppKit
import Foundation

// Builds macOS Terminal.app `.terminal` profiles from terminal/palette.json.
//
// Usage: swift build_terminal_profiles.swift palette.json outDir
//
// The profile is derived from the user's current default Terminal profile so
// window geometry, shell settings and every unrelated key keep their existing
// values; only the name, the palette and the font are replaced.

let args = CommandLine.arguments
guard args.count >= 3 else {
    FileHandle.standardError.write(Data("usage: build_terminal_profiles.swift <palette.json> <outDir>\n".utf8))
    exit(2)
}
let paletteURL = URL(fileURLWithPath: args[1])
let outDir = URL(fileURLWithPath: args[2])

func die(_ message: String) -> Never {
    FileHandle.standardError.write(Data((message + "\n").utf8))
    exit(1)
}

func parseHex(_ raw: String) -> NSColor {
    var hex = raw.trimmingCharacters(in: .whitespacesAndNewlines)
    if hex.hasPrefix("#") { hex.removeFirst() }
    guard hex.count == 6, let value = UInt32(hex, radix: 16) else {
        die("bad hex color: \(raw)")
    }
    let r = CGFloat((value >> 16) & 0xFF) / 255.0
    let g = CGFloat((value >> 8) & 0xFF) / 255.0
    let b = CGFloat(value & 0xFF) / 255.0
    return NSColor(srgbRed: r, green: g, blue: b, alpha: 1.0)
}

// NSColor's archive uses sRGB; the terminal decodes it with NSKeyedUnarchiver.
func archiveColor(_ color: NSColor) -> Data {
    do {
        return try NSKeyedArchiver.archivedData(withRootObject: color, requiringSecureCoding: false)
    } catch {
        die("cannot archive color \(color): \(error)")
    }
}

func archiveFont(_ font: NSFont) -> Data {
    do {
        return try NSKeyedArchiver.archivedData(withRootObject: font, requiringSecureCoding: false)
    } catch {
        die("cannot archive font \(font.fontName): \(error)")
    }
}

// MARK: palette

struct Variant {
    let name: String
    let background: NSColor
    let foreground: NSColor
    let bold: NSColor
    let cursor: NSColor
    let selection: NSColor
    let fontSize: CGFloat
    let ansi: [String: NSColor]
}

func loadPalette(_ url: URL) -> [String: Variant] {
    guard let data = try? Data(contentsOf: url),
          let root = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else {
        die("cannot read palette at \(url.path)")
    }
    var out: [String: Variant] = [:]
    for (key, raw) in root {
        guard let dict = raw as? [String: Any],
              let name = dict["name"] as? String,
              let background = dict["background"] as? String,
              let foreground = dict["foreground"] as? String,
              let bold = dict["bold"] as? String,
              let cursor = dict["cursor"] as? String,
              let selection = dict["selection"] as? String,
              let ansiRaw = dict["ansi"] as? [String: String] else {
            die("palette variant '\(key)' is incomplete")
        }
        var ansi: [String: NSColor] = [:]
        for (role, hex) in ansiRaw { ansi[role] = parseHex(hex) }
        out[key] = Variant(
            name: name,
            background: parseHex(background),
            foreground: parseHex(foreground),
            bold: parseHex(bold),
            cursor: parseHex(cursor),
            selection: parseHex(selection),
            fontSize: CGFloat((dict["fontSize"] as? NSNumber)?.doubleValue ?? 13),
            ansi: ansi
        )
    }
    return out
}

// MARK: base profile

let terminalPrefsURL = URL(fileURLWithPath: NSString(string: "~/Library/Preferences/com.apple.Terminal.plist").expandingTildeInPath)

func baseProfile() -> [String: Any] {
    var fallback: [String: Any] = [
        "type": "Window Settings",
        "ProfileCurrentVersion": 2.09,
        "TerminalType": "xterm-256color",
        "columnCount": 100,
        "rowCount": 30,
        "BackgroundAlphaInactive": 1.0,
        "BackgroundBlur": 0.0,
        "BackgroundBlurInactive": 0.0,
        "BackgroundSettingsForInactiveWindows": true,
        "BlinkText": false,
        "CursorBlink": true,
        "CursorType": 1,
        "DisableANSIColor": false,
        "DynamicANSIForegroundColors": true,
        "FontAntialias": true,
        "FontHeightSpacing": 1.0,
        "FontWidthSpacing": 1,
        "UseBoldFonts": true,
        "UseBrightBold": true,
        "ShowTTYNameInTitle": false,
        "ShowRepresentedURLPathInTitle": false,
        "ShowShellCommandInTitle": false,
        "ShowWindowSettingsNameInTitle": false,
        "ShowComponentsWhenTabHasCustomTitle": false,
    ]
    guard let data = try? Data(contentsOf: terminalPrefsURL),
          let prefs = try? PropertyListSerialization.propertyList(from: data, options: [], format: nil) as? [String: Any],
          let settings = prefs["Window Settings"] as? [String: Any] else {
        return fallback
    }
    let preferred = (prefs["Default Window Settings"] as? String) ?? "Basic"
    if let profile = settings[preferred] as? [String: Any] { fallback = profile }
    else if let profile = settings["Basic"] as? [String: Any] { fallback = profile }
    return fallback
}

// MARK: build

func font(size: CGFloat) -> NSFont {
    if let menlo = NSFont(name: "Menlo", size: size) { return menlo }
    return NSFont.monospacedSystemFont(ofSize: size, weight: .regular)
}

func buildProfile(_ variant: Variant) -> [String: Any] {
    var profile = baseProfile()
    profile["name"] = variant.name
    profile["type"] = "Window Settings"
    profile["ProfileCurrentVersion"] = 2.09
    profile["DisableANSIColor"] = false
    profile["UseBrightBold"] = true
    profile["UseBoldFonts"] = true
    profile["Font"] = archiveFont(font(size: variant.fontSize))
    profile["BackgroundColor"] = archiveColor(variant.background)
    profile["TextColor"] = archiveColor(variant.foreground)
    profile["TextBoldColor"] = archiveColor(variant.bold)
    profile["CursorColor"] = archiveColor(variant.cursor)
    profile["SelectionColor"] = archiveColor(variant.selection)
    let mapping: [String: String] = [
        "black": "ANSIBlackColor",
        "red": "ANSIRedColor",
        "green": "ANSIGreenColor",
        "yellow": "ANSIYellowColor",
        "blue": "ANSIBlueColor",
        "magenta": "ANSIMagentaColor",
        "cyan": "ANSICyanColor",
        "white": "ANSIWhiteColor",
        "brightBlack": "ANSIBrightBlackColor",
        "brightRed": "ANSIBrightRedColor",
        "brightGreen": "ANSIBrightGreenColor",
        "brightYellow": "ANSIBrightYellowColor",
        "brightBlue": "ANSIBrightBlueColor",
        "brightMagenta": "ANSIBrightMagentaColor",
        "brightCyan": "ANSIBrightCyanColor",
        "brightWhite": "ANSIBrightWhiteColor",
    ]
    for (role, key) in mapping {
        guard let color = variant.ansi[role] else { die("missing ansi role \(role)") }
        profile[key] = archiveColor(color)
    }
    return profile
}

let palette = loadPalette(paletteURL)
try? FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)

for key in ["light", "dark"] {
    guard let variant = palette[key] else { die("palette is missing '\(key)'") }
    let profile = buildProfile(variant)
    // Round-trip every archived color so a bad archive cannot reach Terminal.
    for (field, value) in profile where field.hasSuffix("Color") {
        guard let data = value as? Data else { continue }
        guard (try? NSKeyedUnarchiver.unarchivedObject(ofClass: NSColor.self, from: data)) != nil else {
            die("color field \(field) did not round-trip")
        }
    }
    guard let data = try? PropertyListSerialization.data(fromPropertyList: profile, format: .xml, options: 0) else {
        die("cannot serialize \(variant.name)")
    }
    let out = outDir.appendingPathComponent("\(variant.name).terminal")
    try data.write(to: out)
    print("wrote \(out.path)")
}
