# Social share card (1200 x 630) for the professional portfolio.
# Uses the existing portrait and local Windows fonts. No external services.
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'uploads/og-card.jpg'
$portraitPath = Join-Path $root 'uploads/pedro.jpg'
$bitmap = New-Object System.Drawing.Bitmap(1200,630)
$g = [System.Drawing.Graphics]::FromImage($bitmap)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
function Brush($r,$b,$c) { New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($r,$b,$c)) }
$navy = Brush 20 36 58
$blue = Brush 37 76 219
$white = Brush 255 255 255
$muted = Brush 191 205 225
$paper = Brush 242 245 249
$line = Brush 220 228 236
$fontName = New-Object System.Drawing.Font('Segoe UI',68,[System.Drawing.FontStyle]::Bold,[System.Drawing.GraphicsUnit]::Pixel)
$fontRole = New-Object System.Drawing.Font('Segoe UI',29,[System.Drawing.FontStyle]::Regular,[System.Drawing.GraphicsUnit]::Pixel)
$fontSmall = New-Object System.Drawing.Font('Segoe UI',20,[System.Drawing.FontStyle]::Regular,[System.Drawing.GraphicsUnit]::Pixel)
$fontMark = New-Object System.Drawing.Font('Segoe UI',35,[System.Drawing.FontStyle]::Bold,[System.Drawing.GraphicsUnit]::Pixel)
$fmt = [System.Drawing.StringFormat]::GenericTypographic
$g.FillRectangle($navy,0,0,1200,630)
$g.FillRectangle($blue,58,48,52,52)
$g.DrawString('pl.',$fontMark,$white,62,46,$fmt)
$g.DrawString('pedrolou.dev',$fontSmall,$white,125,62,$fmt)
$g.DrawString('Desenvolvedor full stack',$fontRole,$white,60,347,$fmt)
$g.DrawString('Pedro',$fontName,$white,55,145,$fmt)
$name = 'Louren' + [char]0x00E7 + 'oni Lima'
$g.DrawString($name,$fontName,$white,55,224,$fmt)
$g.DrawString('SaaS, IA aplicada e automa' + [char]0x00E7 + [char]0x00E3 + 'o',$fontSmall,$muted,60,400,$fmt)

$g.FillRectangle($blue,60,497,635,2)
$g.DrawString('React  /  TypeScript  /  Node.js  /  MCP',$fontSmall,$white,60,522,$fmt)
$g.FillRectangle($blue,772,72,382,500)
$g.FillRectangle($blue,755,55,382,500)
$photo = [System.Drawing.Image]::FromFile($portraitPath)
$g.DrawImage($photo,771,71,350,350)
$g.DrawString('Pedro Louren' + [char]0x00E7 + 'oni Lima',$fontSmall,$white,775,450,$fmt)
$g.DrawString('Goi' + [char]0x00E2 + 'nia, Brasil',$fontSmall,$white,775,482,$fmt)
$encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$parameters = New-Object System.Drawing.Imaging.EncoderParameters(1)
$parameters.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality,92L)
$bitmap.Save($out,$encoder,$parameters)
$photo.Dispose()
$g.Dispose()
$bitmap.Dispose()
Write-Output "Social card: $out"
