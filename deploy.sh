#!/bin/bash
# Deploy ke raptor-vps. Pakai: ./deploy.sh [folder-tujuan-di-server]
# Membuat cadangan folder tujuan lebih dulu (di luar folder web), lalu rsync.
# Tidak pernah menimpa config.php, data.php, db.json.php (data dan kunci di server).
set -euo pipefail
TARGET="${1:-/www/wwwroot/save.ngiliyun.my.id/koding}"
HERE="$(cd "$(dirname "$0")" && pwd)"
[ -f "$HERE/.deploy.env" ] && . "$HERE/.deploy.env"
: "${HOST:?isi HOST di .deploy.env, contoh: HOST=pengguna@alamat-server}"
STAMP="$(date +%Y%m%d-%H%M%S)"
BAK="/root/koding-backups/koding-$STAMP"
ssh "$HOST" "mkdir -p /root/koding-backups && [ -d '$TARGET' ] && cp -a '$TARGET' '$BAK' || true"
echo "$BAK" > "$HERE/.last-backup"
echo "Cadangan: $BAK"
rsync -rlt --delete \
  --exclude='config.php' --exclude='data.php' --exclude='db.json*' --exclude='.last-backup' \
  --exclude='.git' --exclude='.gitignore' --exclude='*.md' --exclude='node_modules' \
  --exclude='test-screenshots' --exclude='laporan-visual' --exclude='analysis' --exclude='tools' \
  --exclude='misi-assets/bentuk/' --exclude='*.sh' --exclude='.DS_Store' --exclude='config.example.php' \
  --exclude='hasil' --exclude='docs' --exclude='.deploy.env' \
  "$HERE/" "$HOST:$TARGET/"
ssh "$HOST" "cd '$TARGET' && chown -R www:www . && find . -type d -exec chmod 755 {} + && find . -type f -exec chmod 644 {} + && [ -f config.php ] && chmod 640 config.php; php -l api.php; [ -f config.php ] && php -l config.php"
echo "Deploy selesai ke $TARGET"
