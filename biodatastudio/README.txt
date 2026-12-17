Biodata Studio — Mobile-only preview and PDF share fix

Replace these three files in biodatastudio/:
- studio-mobile.html
- mobile.css
- wizard.js

Do not replace desktop files or app.js. Existing app.js, bundle.js, templates,
backgrounds, locales, fonts and vendor assets remain unchanged.

Changes:
- Preview window is 2pt taller on mobile.
- Preview scales to the available width and scrolls vertically only.
- Preview layout/scroll is refreshed and reset after switching wizard steps.
- Background quick-colour palette is visible only when Custom colour is selected.
- PDF WhatsApp sharing uses a prepare-then-tap flow so the Android share sheet
  is opened by a fresh user gesture; if sharing is unavailable, PDF downloads.
- Updated asset version query strings prevent stale mobile CSS/JS caching.
