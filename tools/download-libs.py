# Cross-platform alternative: python download-libs.py
import pathlib, urllib.request
B = "https://cdnjs.cloudflare.com/ajax/libs"
FILES = {
    "pdf.min.js": f"{B}/pdf.js/3.11.174/pdf.min.js",
    "pdf.worker.min.js": f"{B}/pdf.js/3.11.174/pdf.worker.min.js",
    "pdf-lib.min.js": f"{B}/pdf-lib/1.17.1/pdf-lib.min.js",
    "jszip.min.js": f"{B}/jszip/3.10.1/jszip.min.js",
}
lib = pathlib.Path(__file__).parent / "lib"
lib.mkdir(exist_ok=True)
for name, url in FILES.items():
    data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
    assert len(data) > 1000, name
    (lib / name).write_bytes(data)
    print("Saved lib/" + name)
print("Done. All libraries are now inside the lib folder.")
