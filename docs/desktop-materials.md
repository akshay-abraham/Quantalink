# Desktop materials

The desktop follows macOS Tahoe references rather than the classic website's visual system:

- The Dock uses a clear floating material with a fine lit rim.
- Spotlight and system menus use a denser frosted material for readable results.
- App sidebars are inset panels; toolbar controls use small glass capsules.
- Photos places its library controls over the image grid. The year filters, search, and photo viewer retain their existing behavior.

`src/tahoe/app/materials.css` contains the shared light/dark tokens and surface treatments. The optional `LiquidGlassLayer` uses [`@ybouane/liquidglass`](https://liquid-glass.ybouane.com/) for wallpaper-aligned edge refraction. Native `backdrop-filter` samples live app content across the main surface; the decorative shader does not rasterize or duplicate application text.

Only the Dock, Spotlight, and an opted-in navigation group in the focused toolbar allocate renderers. Each surface destroys its renderer and releases its WebGL context when closed, hidden, or deactivated. Mobile, reduced-motion, reduced-transparency, gradient wallpapers, and unavailable WebGL use the CSS material. The published library calls `patch-package` during installation, so the development dependency supplies that command for CI. npm 12 also has a pinned install-script entry for this package. The library is loaded on demand, and the classic portfolio does not import it.

Reference material:

- [Apple: macOS Tahoe design and Spotlight](https://www.apple.com/newsroom/2025/06/macos-tahoe-26-makes-the-mac-more-capable-productive-and-intelligent-than-ever/)
- [Apple Photos library screenshot](https://help.apple.com/assets/68CC87B9CAAD76736901E52B/68CC87BBC2E039F703036A8A/id_ID/36444314b8e0804b991e70a9208c3063.png)
- [Finder in the MacStories Tahoe review](https://www.macstories.net/stories/macos-26-tahoe-the-macstories-review/2/)

The portfolio retains its own projects, photographs, notes, and file actions; these references guide the window chrome and materials.
