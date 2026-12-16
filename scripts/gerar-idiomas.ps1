# Compatibilidade com o comando antigo. A fonte bilingue fica em src/editions/.
Push-Location (Split-Path $PSScriptRoot -Parent)
try {
  node scripts/build-local.mjs
  if ($LASTEXITCODE -ne 0) { throw "Falha ao gerar o portfolio." }
} finally {
  Pop-Location
}
