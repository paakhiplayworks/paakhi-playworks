DocImageStudio: hosting folder (all files live in this "html" folder)

html/
  docimagestudio.html     The app (your version, including the Google Analytics code)
  lib/                    Library files the app loads first (pdf-lib, JSZip are already here)
  download-libs.ps1       Windows: downloads the remaining pdf.js files into lib/
  download-libs.py        Same thing with Python
  section-snippet.html    Code to paste into paakhiplayworks.com as a section

STEPS
1. (Recommended, once) Put the last two library files inside this folder:
   Windows:  powershell -ExecutionPolicy Bypass -File .\download-libs.ps1
   Or:       python download-libs.py
   After this, lib/ holds pdf-lib.min.js, pdf.min.js, pdf.worker.min.js, jszip.min.js
   and the app no longer needs any outside library host.
   If you skip this step the app still works: for any file missing from lib/ it automatically loads
   the same version from cdnjs.
2. Upload the whole html folder to your website (FTP, hosting file manager, etc.) so it opens at
   https://www.paakhiplayworks.com/html/docimagestudio.html
3. Paste section-snippet.html into your page to show it as a "Tools" section.

NOTES
- Serve it over HTTPS.
- If your host sends the header X-Frame-Options: DENY, change it to SAMEORIGIN so the section can show the page.
- Google Analytics (G-WJXLE9R7YM) records tool usage events (tool name, file count, file types, sizes). It does not
  receive file names or file contents. Consider adding a short privacy/cookie notice to your site.
