import sys
sys.path.insert(0, "/private/tmp/claude-501/s/638102165326/scratchpad")
from shared import *
from page_index import INDEX_CSS, INDEX_BODY, INDEX_JS
from page_remote import REMOTE_CSS, REMOTE_BODY, REMOTE_JS
INDEX_JS = open("/private/tmp/claude-501/s/638102165326/scratchpad/missions.js").read() + "\n" + INDEX_JS
OUT = "/Users/ahmadngiliyun/Sites/koding-ai-pkbm/"

def page(title, css, body, js, viewport, head=""):
    names = collect(body, js, "download external-link check volume-2 volume-x star send eye lock timer")
    h = f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="{viewport}">
{head}<title>{title}</title>
<style>
{FONTS}{css}</style>
</head>
<body class="bgfx">
{sprite(names)}
{body}
<script>
{js}
</script>
</body>
</html>
"""
    return expand(h)

vp = "width=device-width, initial-scale=1, viewport-fit=cover"
open(OUT + "index.html", "w", encoding="utf-8").write(page("Ikut Kuis - Mas Ilyun", INDEX_CSS, INDEX_BODY, INDEX_JS, vp))
open(OUT + "remote.html", "w", encoding="utf-8").write(page("Remote Mas Ilyun", REMOTE_CSS, REMOTE_BODY, REMOTE_JS, vp, '<meta name="robots" content="noindex">\n'))
print("pages ok")
