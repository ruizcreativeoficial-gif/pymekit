#!/usr/bin/env bash
# Trae el último build publicado en la rama `deploy-dist` y lo aplica al sitio.
#
# Lo ejecuta `pymekit-pull.timer` (systemd) cada minuto. A diferencia del deploy por SSH,
# este camino depende sólo de que el VPS pueda salir a GitHub por HTTPS: si un firewall o
# un corte de red impide las conexiones entrantes al puerto 22, la publicación igual llega.
set -euo pipefail

REPO="ruizcreativeoficial-gif/pymekit"
BRANCH="deploy-dist"
RAW="https://raw.githubusercontent.com/$REPO/$BRANCH"
TARBALL="https://codeload.github.com/$REPO/tar.gz/refs/heads/$BRANCH"
WEBROOT=/var/www/pymekit
STATE=/var/lib/pymekit

mkdir -p "$STATE"

# Nunca dos corridas a la vez (timer + disparo manual, por ejemplo).
exec 9>"$STATE/lock"
flock -n 9 || exit 0

# Consulta barata: si el SHA remoto coincide con el aplicado, no se baja nada.
REMOTE=$(curl -fsS --max-time 20 --retry 2 "$RAW/version.json?ts=$(date +%s)" 2>/dev/null \
  | sed -n 's/.*"sha":"\([^"]*\)".*/\1/p' || true)
if [[ -z "${REMOTE:-}" ]]; then
  echo "$(date -Is) sin version.json en $BRANCH: nada publicado todavía"
  exit 0
fi

LOCAL=$(cat "$STATE/deployed.sha" 2>/dev/null || echo none)
if [[ "$REMOTE" == "$LOCAL" ]]; then
  exit 0
fi

echo "$(date -Is) nueva versión $REMOTE (aplicada: $LOCAL)"

TMP=$(mktemp -d /tmp/pymekit-pull.XXXXXX)
trap 'rm -rf "$TMP"' EXIT

curl -fsS --max-time 180 --retry 3 --retry-delay 5 "$TARBALL" -o "$TMP/artefacto.tar.gz"
mkdir -p "$TMP/build"
tar -xzf "$TMP/artefacto.tar.gz" -C "$TMP/build" --strip-components=1

# Verificación mínima: nunca vaciar el sitio con un build incompleto.
if [[ ! -f "$TMP/build/index.html" || ! -f "$TMP/build/ads.txt" ]]; then
  echo "ERROR: artefacto incompleto (falta index.html o ads.txt)" >&2
  exit 1
fi

chmod -R a+rX "$TMP/build"
rsync -a --delete "$TMP/build/" "$WEBROOT/"

nginx -t
systemctl reload nginx

printf '%s\n' "$REMOTE" > "$STATE/deployed.sha"
echo "$(date -Is) deploy ok $REMOTE"
