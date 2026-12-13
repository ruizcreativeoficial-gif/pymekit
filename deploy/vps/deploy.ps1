# Publica el sitio estático en el VPS (nginx). Uso:
#   pwsh -File deploy/vps/deploy.ps1
# Requiere: npm, tar, scp y ssh en el PATH, y acceso SSH por clave a root@2.25.225.127.

param(
    [string]$HostIp = '2.25.225.127',
    [string]$User = 'root',
    [string]$WebRoot = '/var/www/pymekit'
)

$ErrorActionPreference = 'Stop'

Write-Host '==> Build de Astro' -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw 'El build falló.' }

$archive = Join-Path $env:TEMP 'pymekit-dist.tar.gz'
if (Test-Path $archive) { Remove-Item $archive -Force }

Write-Host '==> Empaquetando dist/' -ForegroundColor Cyan
tar -czf $archive -C dist .
if ($LASTEXITCODE -ne 0) { throw 'No se pudo crear el tar.gz.' }

Write-Host '==> Subiendo al VPS' -ForegroundColor Cyan
scp $archive "$User@${HostIp}:/tmp/pymekit-dist.tar.gz"
if ($LASTEXITCODE -ne 0) { throw 'scp falló.' }

Write-Host '==> Publicando (permisos incluidos)' -ForegroundColor Cyan
ssh "$User@$HostIp" "rm -rf $WebRoot/* && tar -xzf /tmp/pymekit-dist.tar.gz -C $WebRoot && chmod -R a+rX $WebRoot && nginx -t && systemctl reload nginx && rm -f /tmp/pymekit-dist.tar.gz"
if ($LASTEXITCODE -ne 0) { throw 'La publicación remota falló.' }

Remove-Item $archive -Force
Write-Host '==> Listo: https://pymekit.tech' -ForegroundColor Green
