#!/usr/bin/env bash
# Publica un artefacto subido por GitHub Actions.
# Se instala en /usr/local/bin/pymekit-deploy y es el ÚNICO comando que el usuario
# `deploy` puede ejecutar con sudo.
set -euo pipefail

ARCHIVE="${1:-/tmp/pymekit-deploy.tar.gz}"
STAGE=/var/www/pymekit.stage
WEBROOT=/var/www/pymekit

if [[ ! -f "$ARCHIVE" ]]; then
  echo "ERROR: falta el artefacto $ARCHIVE" >&2
  exit 1
fi

rm -rf "$STAGE"
mkdir -p "$STAGE"
/usr/bin/tar -xzf "$ARCHIVE" -C "$STAGE"

# Verificación mínima: nunca vaciar el sitio con un artefacto incompleto.
if [[ ! -f "$STAGE/index.html" || ! -f "$STAGE/ads.txt" ]]; then
  echo "ERROR: artefacto inválido (falta index.html o ads.txt)" >&2
  rm -rf "$STAGE"
  exit 1
fi

chmod -R a+rX "$STAGE"
/usr/bin/rsync -a --delete "$STAGE/" "$WEBROOT/"
rm -rf "$STAGE" "$ARCHIVE"

/usr/sbin/nginx -t
/usr/bin/systemctl reload nginx
echo "deploy ok $(date -Is)"
