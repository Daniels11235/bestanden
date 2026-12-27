// HTML nach PNG mit echtem WebKit: foto auftrag.txt   (je Zeile: datei.html <TAB> aus.png <TAB> breite <TAB> hoehe <TAB> faktor)
import AppKit
import WebKit
final class D: NSObject, WKNavigationDelegate {
  var l: [[String]]; let w: NSWindow; let v: WKWebView
  init(_ l: [[String]]) { self.l = l; v = WKWebView(frame: NSRect(x: 0, y: 0, width: 100, height: 100)); w = NSWindow(contentRect: v.frame, styleMask: .borderless, backing: .buffered, defer: false); super.init(); w.contentView = v; v.navigationDelegate = self; next() }
  func next() { guard let a = l.first else { exit(0) }; let r = NSRect(x: 0, y: 0, width: Int(a[2])!, height: Int(a[3])!); w.setContentSize(r.size); v.frame = r; let u = URL(fileURLWithPath: a[0]); v.loadFileURL(u, allowingReadAccessTo: u.deletingLastPathComponent().deletingLastPathComponent()) }
  func webView(_ x: WKWebView, didFinish n: WKNavigation!) { DispatchQueue.main.asyncAfter(deadline: .now() + 0.15) { [self] in
    let a = l.removeFirst(), f = Double(a[4])!, W = Int(Double(a[2])! * f), H = Int(Double(a[3])! * f)
    v.takeSnapshot(with: nil) { i, _ in
      let r = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: W, pixelsHigh: H, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
      NSGraphicsContext.saveGraphicsState(); NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: r); NSGraphicsContext.current!.imageInterpolation = .high; i!.draw(in: NSRect(x: 0, y: 0, width: W, height: H)); NSGraphicsContext.restoreGraphicsState()
      try! r.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[1])); self.next() } } }
}
let app = NSApplication.shared; app.setActivationPolicy(.prohibited)
let d = D(try! String(contentsOfFile: CommandLine.arguments[1], encoding: .utf8).split(separator: "\n").map { $0.split(separator: "\t").map(String.init) }); _ = d; app.run()
