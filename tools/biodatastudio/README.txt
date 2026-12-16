Biodata Studio – separated layouts, palettes and backgrounds

Layout choices
- The layout gallery contains the four established layouts: Classic Maroon, Modern Slate, Royal Emerald and Floral Blush.
- The former Floral Rose template has been removed from the layout gallery.
- Layouts control structure, orientation, typography, spacing and decorative layout styling only.

Colour palettes
- Colour palettes remain independent and control the complete colour system (page, text, headings, accents, borders and muted text) across all layouts.

Background catalogue
- Background artwork is a separate selector, independent of layout and palette.
- backgrounds/catalog.json is the catalogue. Add a folder under backgrounds/<id>/, place the image there, then add an entry with id, name, folder and path.
- The included Floral Rose artwork is now selectable as a background.
- The Plain background option is always available.

PDF export
- The existing per-A4-page 4x PNG capture is retained (approximately 384 DPI).
- Background artwork is embedded before capture to avoid cross-origin canvas taint.

Files
- app.js, studio.html, bundle.js
- backgrounds/catalog.json
- backgrounds/floral-rose/background.jpg and preview.png

Validation
- JavaScript syntax checked with node --check. Browser-level preview/PDF testing remains recommended.

Troubleshooting update
- The background selector now resolves paths from the actual loaded app.js URL.
- Floral Rose is included as a fallback selector entry if backgrounds/catalog.json is missing or inaccessible.
- The preview renderer and PDF exporter both use the same resolved artwork URL.
- Deploy app.js and the complete backgrounds/ folder at the same relative level.
