# Windows PowerShell. Run once from this folder:  powershell -ExecutionPolicy Bypass -File .\download-libs.ps1
# Downloads the library files into .\lib so the page does not depend on a CDN.
$base = 'https://cdnjs.cloudflare.com/ajax/libs'
$files = @{
  'pdf.min.js'        = "$base/pdf.js/3.11.174/pdf.min.js"
  'pdf.worker.min.js' = "$base/pdf.js/3.11.174/pdf.worker.min.js"
  'pdf-lib.min.js'    = "$base/pdf-lib/1.17.1/pdf-lib.min.js"
  'jszip.min.js'      = "$base/jszip/3.10.1/jszip.min.js"
}
New-Item -ItemType Directory -Force -Path "$PSScriptRoot\lib" | Out-Null
foreach ($name in $files.Keys) {
  Invoke-WebRequest -Uri $files[$name] -OutFile "$PSScriptRoot\lib\$name" -UseBasicParsing
  Write-Host "Saved lib\$name"
}
Write-Host "Done. All libraries are now inside the lib folder."
