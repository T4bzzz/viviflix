# Winziger statischer Dateiserver fuer lokale Vorschau, ohne Node/Python noetig.
# Aufruf: powershell -File scripts/serve.ps1 [-Port 5173]

param(
  [int]$Port = 5173,
  [string]$Root = (Split-Path -Parent $PSScriptRoot)
)

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serving $Root on http://localhost:$Port/"

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    try {
      $localPath = $request.Url.LocalPath
      if ($localPath -eq "/") { $localPath = "/index.html" }
      $filePath = Join-Path $Root ($localPath.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar))

      $response.SendChunked = $false
      $response.KeepAlive = $false

      if (Test-Path $filePath -PathType Leaf) {
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        $contentType = switch ($ext) {
          ".html" { "text/html; charset=utf-8" }
          ".css"  { "text/css" }
          ".js"   { "application/javascript" }
          ".json" { "application/json" }
          ".svg"  { "image/svg+xml" }
          ".png"  { "image/png" }
          ".webp" { "image/webp" }
          ".wav"  { "audio/wav" }
          default { "application/octet-stream" }
        }
        $response.StatusCode = 200
        $response.ContentType = $contentType
        $response.ContentLength64 = [int64]$bytes.Length
        if ($request.HttpMethod -ne "HEAD") {
          $response.OutputStream.Write($bytes, 0, $bytes.Length)
        }
      } else {
        $response.StatusCode = 404
        $response.ContentLength64 = 0
      }
    } catch {
      Write-Host "Request error: $_"
      try { $response.StatusCode = 500 } catch {}
    } finally {
      try { $response.OutputStream.Flush() } catch {}
      try { $response.OutputStream.Close() } catch {}
      try { $response.Close() } catch {}
    }
  }
} finally {
  $listener.Stop()
}
