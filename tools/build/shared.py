import re, os

ICONS = "/private/tmp/claude-501/s/638102165326/scratchpad/lu/package/icons"
ICON_NAMES = set(f[:-4] for f in os.listdir(ICONS) if f.endswith(".svg"))

FONTS = """@font-face{font-family:"Bricolage Grotesque";src:url(fonts/bricolage-grotesque-latin-wght-normal.woff2) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:"Instrument Sans";src:url(fonts/instrument-sans-latin-wght-normal.woff2) format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#F6F9FF;--surface:#FFFFFF;--line:#D5DFF0;--text:#0B1B3A;--dim:#4A5878;--green:#15803D;--blue:#1D4ED8;--orange:#F97316;--orange-t:#C2570C;--navy:#0B1B3A;--tint-g:#D6F0DF;--tint-b:#DCE8FF;--tint-o:#FFE6D0;--r:20px;--head:"Bricolage Grotesque","Segoe UI",system-ui,sans-serif;--body:"Instrument Sans","Segoe UI",system-ui,sans-serif}
.ic{width:1em;height:1em;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-.125em}
.bgfx{background-color:var(--bg);background-image:radial-gradient(520px 380px at 100% 0%,rgba(29,78,216,.09),transparent 70%),linear-gradient(rgba(11,27,58,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(11,27,58,.045) 1px,transparent 1px);background-size:auto,48px 48px,48px 48px}
.logo{width:36px;height:36px;border-radius:10px;background:var(--green);color:#fff;font:800 22px/36px var(--head);text-align:center;flex:none}
.badge{display:inline-flex;align-items:center;gap:10px;padding:6px 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--surface);color:var(--text);font-weight:600;white-space:nowrap}
.badge .dot{width:10px;height:10px;border-radius:50%;background:var(--green)}
.badge.o .dot{background:var(--orange)}
.badge.b .dot{background:var(--blue)}
.badge.off .dot{background:#C0392B}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;font:700 1em var(--body);border:2px solid transparent;border-radius:999px;padding:.6em 1.4em;background:var(--green);color:#fff;cursor:pointer;text-decoration:none;min-height:48px;transition:transform .12s,background .15s,border-color .15s}
.btn:active{transform:scale(.95)}
.btn.alt{background:var(--surface);color:var(--text);border-color:var(--navy)}
.btn.alt:active{background:var(--tint-b)}
.btn.warn{background:var(--orange);color:var(--navy)}
.hl-g,.hl-b,.hl-o{background-repeat:no-repeat;background-position:0 92%;background-size:100% .38em;padding:0 .06em}
.hl-g{background-image:linear-gradient(rgba(21,128,61,.3),rgba(21,128,61,.3))}
.hl-b{background-image:linear-gradient(rgba(29,78,216,.3),rgba(29,78,216,.3))}
.hl-o{background-image:linear-gradient(rgba(249,115,22,.4),rgba(249,115,22,.4))}
.blk{display:inline-flex;align-items:center;gap:.35em;padding:.16em .75em;border-radius:.55em;font:700 .86em/1.2 var(--body);color:var(--navy);border:2px solid rgba(11,27,58,.35);vertical-align:middle;margin:.12em .1em}
.blk.e{background:#FFBF00}.blk.m{background:#4C97FF}.blk.l{background:#9966FF;color:#fff}.blk.c{background:#FFAB19}
.blk .flag{width:1.25em;height:1.25em;flex:none}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
"""

def sprite(names):
    out = ['<svg width="0" height="0" style="position:absolute" aria-hidden="true">']
    for n in names:
        p = os.path.join(ICONS, n + ".svg")
        assert os.path.exists(p), "ikon tidak ada: " + n
        svg = open(p).read()
        inner = re.search(r"<svg[^>]*>(.*)</svg>", svg, re.S).group(1)
        inner = re.sub(r"\s+", " ", inner).strip()
        out.append('<symbol id="i-%s" viewBox="0 0 24 24">%s</symbol>' % (n, inner))
    out.append("</svg>")
    return "\n".join(out)

def collect(*texts):
    names = []
    for t in texts:
        for n in re.findall(r"\{\{i:([a-z0-9-]+)\}\}", t):
            if n not in names:
                names.append(n)
        for n in re.findall(r"""["'`]([a-z][a-z0-9-]*)["'`]""", t):
            if n in ICON_NAMES and n not in names:
                names.append(n)
    return names

def expand(t):
    return re.sub(r"\{\{i:([a-z0-9-]+)\}\}", r'<svg class="ic" aria-hidden="true"><use href="#i-\1"/></svg>', t)
