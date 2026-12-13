#!/usr/bin/env bash
# Prepara el usuario `deploy` y el script de publicación en el VPS.
# Ejecutar como root una sola vez (idempotente).
set -euo pipefail

if ! id deploy >/dev/null 2>&1; then
  useradd -m -s /bin/bash deploy
fi

install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
touch /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys

install -m 755 -o root -g root "$(dirname "$0")/pymekit-deploy.sh" /usr/local/bin/pymekit-deploy

cat > /etc/sudoers.d/pymekit-deploy <<'EOF'
deploy ALL=(root) NOPASSWD: /usr/local/bin/pymekit-deploy
EOF
chmod 440 /etc/sudoers.d/pymekit-deploy
visudo -cf /etc/sudoers.d/pymekit-deploy

echo "Usuario deploy y /usr/local/bin/pymekit-deploy listos."
