# Biodata Studio

Run locally: `python3 -m http.server` inside this folder, then open http://localhost:8000 (templates load with fetch, so file:// will not work).

## Add a template

1. Copy any folder in `templates/` and rename it (e.g. `templates/royal-navy/`).
2. Edit `config.json` (id, name, category, colors, fonts, layout.header = side|top, border, sectionOrder, active).
3. Edit `template.css` (scope rules with `.tpl-<id>`), replace `preview.svg` (or use a .png and set `"preview"`).
4. Add `{"id":"royal-navy","path":"royal-navy","active":true}` to `templates/catalog.json`.
Set `"active": false` in the catalog or config to hide a template. Optional `"fontUrl"` loads extra web fonts.

## Languages

`locales/<code>.json` holds field labels, section headings, dropdown options and common phrases for en, hi, pa, gu, mr, bn, ta, te, kn, ml. To add a language: copy `en.json`, translate the values, add the code to `LOCALE` in `app.js` and to the language `<select>` in `index.html`. Anything the user types is never translated.

## Self-hosting scripts and fonts (no CDN needed)

Run `python3 tools/fetch-vendor.py` once on a machine with internet. It fills `vendor/` (html2canvas, jsPDF) and `fonts/` (all web fonts, incl. Indian scripts). Then upload the whole folder.
The page loads local copies first and falls back to the original CDN / Google Fonts if a local file is missing, so it works either way.

## Pages and images

`index.html` = landing page (for Meta ads), `studio.html` = the biodata maker. Landing template cards open the studio with that template selected (`studio.html?tpl=<id>`). Background image slots and sizes: see `images/README.txt`.

## Analytics

Put your Google Analytics 4 ID and/or Meta Pixel ID in `analytics-config.js`. Add `?debug\\\_analytics` to any URL to see events in the browser console.
Events: cta\_click, template\_card clicks, faq\_open, scroll\_depth, studio\_open, form\_start, form\_progress (5/15/30 fields), template\_change, customise, biodata\_language, ui\_language, bilingual, section\_toggle, photo\_added, save\_local, backup\_json, new\_biodata, export\_pdf, export\_png, share\_whatsapp (native / download\_fallback / wa\_me), export\_error.
export\_pdf, export\_png and share\_whatsapp are also sent to Meta as a "Lead". In GA4 mark them as key events.
UTM parameters from your ad links are remembered for the visit and attached to every event. Nothing typed into the biodata is ever sent. A consent banner is on by default (requireConsent). Mention analytics in your Privacy Policy.

