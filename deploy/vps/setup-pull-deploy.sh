#!/usr/bin/env bash
# Instala el deploy por "pull" en el VPS. Se ejecuta como root desde la carpeta que
# contiene pymekit-pull.sh, pymekit-pull.service y pymekit-pull.timer:
#
#   scp deploy/vps/pymekit-pull.* root@IP:/tmp/pymekit-pull/
#   ssh root@IP "cd /tmp/pymekit-pull && bash setup-pull-deploy.sh"
#
# No requiere abrir puertos ni crear usuarios: sólo salida HTTPS a GitHub.
set -euo pipefail

cd "$(dirname "$0")"

install -m 755 pymekit-pull.sh /usr/local/bin/pymekit-pull
install -m 644 pymekit-pull.service /etc/systemd/system/pymekit-pull.service
install -m 644 pymekit-pull.timer /etc/systemd/system/pymekit-pull.timer

systemctl daemon-reload
systemctl enable --now pymekit-pull.timer

echo "--- estado del timer ---"
systemctl list-timers pymekit-pull.timer --no-pager || true
echo
echo "--- primera corrida (puede decir 'nada publicado todavía') ---"
systemctl start pymekit-pull.service
journalctl -u pymekit-pull.service -n 5 --no-pager -o cat || true
