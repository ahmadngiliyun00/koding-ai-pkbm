#!/bin/bash
# Kembalikan server ke versi yang pernah berfungsi.
# ./rollback.sh            -> pulihkan dari cadangan terakhir di server (.last-backup)
# ./rollback.sh v1.1-good  -> pulihkan dari tag git (mis. v1.1-good)
# Folder tujuan bisa diganti: ./rollback.sh v1.1-good /www/wwwroot/save.ngiliyun.my.id/koding-uji
# config.php, data.php, dan db.json.php di server tidak disentuh.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
[ -f "$HERE/.deploy.env" ] && . "$HERE/.deploy.env"
: "${HOST:?isi HOST di .deploy.env, contoh: HOST=pengguna@alamat-server}"
SRC="${1:-}"
TARGET="${2:-/www/wwwroot/save.ngiliyun.my.id/koding}"
EXC=(--exclude='config.php' --exclude='data.php' --exclude='db.json*' --exclude='hasil' --exclude='.deploy.env')
if [ -z "$SRC" ]; then
  BAK="$(cat "$HERE/.last-backup")"
  echo "Memulihkan dari cadangan server: $BAK"
  ssh "$HOST" "mkdir -p '$TARGET' && rsync -rlt --delete --exclude='config.php' --exclude='data.php' --exclude='db.json*' '$BAK/' '$TARGET/' && chown -R www:www '$TARGET'"
else
  TMP="$(mktemp -d)"
  git -C "$HERE" archive "$SRC" | tar -x -C "$TMP"
  echo "Memulihkan dari tag git: $SRC"
  rsync -rlt --delete "${EXC[@]}" --exclude='*.md' --exclude='test-screenshots' --exclude='*.sh' --exclude='config.example.php' --exclude='.gitignore' --exclude='tools' --exclude='analysis' --exclude='docs' "$TMP/" "$HOST:$TARGET/"
  ssh "$HOST" "chown -R www:www '$TARGET' && find '$TARGET' -type d -exec chmod 755 {} + && find '$TARGET' -type f -not -name config.php -exec chmod 644 {} +"
  rm -rf "$TMP"
fi
echo "Rollback selesai: $TARGET"
