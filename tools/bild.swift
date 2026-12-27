// SVG nach PNG, ohne Zusatzprogramme: swift tools/bild.swift ein.svg aus.png breite [hoehe]
import AppKit
let a = CommandLine.arguments, w = Int(a[3])!, h = a.count > 4 ? Int(a[4])! : w
guard let img = NSImage(contentsOfFile: a[1]) else { print("SVG nicht lesbar", a[1]); exit(1) }
let r = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState(); let c = NSGraphicsContext(bitmapImageRep: r)!; c.imageInterpolation = .high; NSGraphicsContext.current = c
img.draw(in: NSRect(x: 0, y: 0, width: w, height: h)); NSGraphicsContext.restoreGraphicsState()
try! r.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[2]))
