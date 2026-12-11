#!/bin/bash
S=/private/tmp/claude-501/s/638102165326/scratchpad
P=/Users/ahmadngiliyun/Sites/koding-ai-pkbm
pkill -f "php -S 127.0.0.1:8099" 2>/dev/null; sleep 0.5
rm -rf $S/site; mkdir -p $S/site
cp -r $P/api.php $P/config.php $P/deck.html $P/index.html $P/remote.html $P/fonts $P/vendor $S/site/
[ -d $P/misi-assets ] && cp -r $P/misi-assets $S/site/
cp $P/CLAUDE.md $S/site/ 2>/dev/null
cat > $S/site/router.php <<'R'
<?php
$f = basename(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
if (preg_match('/^(data|config)\.php$|^db\.json|\.md$|^\.htaccess$/i', $f)) { http_response_code(403); exit; }
return false;
R
cd $S/site && (PHP_CLI_SERVER_WORKERS=8 php -S 127.0.0.1:8099 router.php >$S/php.log 2>&1 & echo $! > $S/php.pid)
sleep 1
