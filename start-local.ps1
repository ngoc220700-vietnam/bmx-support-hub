param(
  [int]$Port = 8088,
  [switch]$NoBrowser
)

$Root = $PSScriptRoot
$Prefix = "http://localhost:$Port/"

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".mjs"  = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".ico"  = "image/x-icon"
  ".pdf"  = "application/pdf"
  ".sql"  = "text/plain; charset=utf-8"
}

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " bMX Clinical & Field Support Hub dang chay tai:" -ForegroundColor Green
Write-Host " $Prefix" -ForegroundColor Yellow
Write-Host " Nhan Ctrl + C de dung may chu." -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Cyan

if (-not $NoBrowser) {
  Start-Process $Prefix
}

try {
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    try {
      $Request = $Context.Request
      $Response = $Context.Response

      $RelPath = [Uri]::UnescapeDataString($Request.Url.AbsolutePath.TrimStart('/'))
      if ([string]::IsNullOrWhiteSpace($RelPath)) { $RelPath = "index.html" }

      $SafePath = Join-Path $Root ($RelPath -replace '/', '\')
      $FullRoot = [System.IO.Path]::GetFullPath($Root)
      $FullTarget = [System.IO.Path]::GetFullPath($SafePath)

      if (-not $FullTarget.StartsWith($FullRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
        $Response.StatusCode = 403
        $Response.Close()
        continue
      }

      if ((Test-Path $FullTarget) -and -not (Get-Item $FullTarget).PSIsContainer) {
        $Ext = [System.IO.Path]::GetExtension($FullTarget).ToLowerInvariant()
        $Response.ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
        $Response.Headers.Add("Cache-Control", "no-cache")
        $Bytes = [System.IO.File]::ReadAllBytes($FullTarget)
        $Response.ContentLength64 = $Bytes.Length
        $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
      } else {
        $Response.StatusCode = 404
        $Msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $Response.OutputStream.Write($Msg, 0, $Msg.Length)
      }
      $Response.Close()
    } catch {
      try { $Context.Response.Abort() } catch {}
    }
  }
} finally {
  $Listener.Stop()
  $Listener.Close()
}
