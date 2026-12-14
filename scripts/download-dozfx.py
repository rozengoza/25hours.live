import re, os, sys, urllib.request, concurrent.futures as cf
SRC = sys.argv[1]  # home.html
CSS = sys.argv[2]
BASE = "https://www.dozfx.com/"
OUT = "public/sites/dozfx"
html = open(SRC, encoding="utf8").read()
css = open(CSS, encoding="utf8").read()
paths = set(re.findall(r'assets/[A-Za-z0-9_./\-]+\.[a-z0-9]+', html))
paths |= {"assets/" + p for p in re.findall(r'url\((?:fonts|img)/[^)?]+', css) for p in [p[4:]]}
for seq in re.findall(r'data-seq="([^"]+)"', html):
    for s in "dm":
        for i in range(60):
            paths.add(f"{seq}/{s}{i:02d}.webp")
paths |= {"assets/img/favicon.ico","assets/img/icon.svg","assets/img/apple-touch-icon.png","assets/site.webmanifest","assets/og/home.jpg"}
paths = {p for p in paths if "${" not in p}
def get(p):
    dest = os.path.join(OUT, p[len("assets/"):])
    if os.path.exists(dest): return p, "skip"
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    try:
        req = urllib.request.Request(BASE + p, headers={"User-Agent": "Mozilla/5.0"})
        d = urllib.request.urlopen(req, timeout=60).read()
        open(dest, "wb").write(d); return p, len(d)
    except Exception as e:
        return p, f"ERR {e}"
with cf.ThreadPoolExecutor(12) as ex:
    res = list(ex.map(get, sorted(paths)))
errs = [r for r in res if str(r[1]).startswith("ERR")]
print(len(res), "files;", len(errs), "errors"); [print(e) for e in errs]
