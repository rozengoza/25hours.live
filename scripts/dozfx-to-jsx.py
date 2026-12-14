import re, sys, os
from html.parser import HTMLParser
SRC, CSS = sys.argv[1], sys.argv[2]
OUT = "src/components/sites/dozfx"
os.makedirs(OUT, exist_ok=True)
VOID = {"img","br","source","input","hr","meta","link","path","circle","rect","line","stop","use","ellipse","polygon","polyline"}
BOOL = {"hidden","defer","muted","loop","playsinline","async","autoplay","controls"}
RENAME = {"class":"className","for":"htmlFor","viewbox":"viewBox","preserveaspectratio":"preserveAspectRatio","playsinline":"playsInline","srcset":"srcSet","fetchpriority":"fetchPriority","crossorigin":"crossOrigin","tabindex":"tabIndex","datetime":"dateTime","colspan":"colSpan","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","fill-rule":"fillRule","clip-rule":"clipRule","stop-color":"stopColor","stop-opacity":"stopOpacity","gradientunits":"gradientUnits","gradienttransform":"gradientTransform","fill-opacity":"fillOpacity","stroke-opacity":"strokeOpacity","stroke-miterlimit":"strokeMiterlimit","clip-path":"clipPath","xlink:href":"xlinkHref","xmlns:xlink":"xmlnsXlink","text-anchor":"textAnchor","font-size":"fontSize","font-family":"fontFamily","font-weight":"fontWeight","letter-spacing":"letterSpacing","maskunits":"maskUnits","patternunits":"patternUnits","spreadmethod":"spreadMethod","stddeviation":"stdDeviation","maskcontentunits":"maskContentUnits","dominant-baseline":"dominantBaseline","vector-effect":"vectorEffect","shape-rendering":"shapeRendering"}
def esc(s): return s.replace("\\","\\\\").replace('"','\\"')
def asset(v):
    return re.sub(r'(?<![\w/.])(?:/)?assets/', '/sites/dozfx/', v).replace("/sites/dozfx/img/seq","/sites/dozfx/img/seq")
def style_obj(s):
    parts=[]
    for d in s.split(";"):
        if ":" not in d: continue
        k,v=d.split(":",1); k=k.strip(); v=v.strip()
        if k.startswith("--"): key=f'"{k}"'
        else: key=re.sub(r'-([a-z])',lambda m:m.group(1).upper(),k)
        parts.append(f'{key}: "{esc(v)}"')
    return "{cssVars({ "+", ".join(parts)+" })}" if any(x.startswith('"--') for x in parts) else "{{ "+", ".join(parts)+" }}"
class P(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=True); s.o=[]; s.stack=[]
    def handle_starttag(s,tag,attrs):
        a=[]
        for k,v in attrs:
            n=RENAME.get(k,k)
            if k=="style": a.append(f"style={style_obj(v)}"); continue
            if v is None: v="" 
            if k in BOOL or v=="" and k not in ("alt","href","value"): 
                a.append(n if k in BOOL else f'{n}=""'); continue
            if k in("src","href","srcset","data-src","data-src-mobile","data-seq","poster","content") or k=="srcset": v=asset(v)
            if k=="href" and v.startswith("/") and not v.startswith("/sites/") and v!="/" : v="https://www.dozfx.com"+v
            if k=="href" and v=="/": v="/"
            a.append(f'{n}="{esc(v)}"' if "{" not in v else f"{n}={{\"{esc(v)}\"}}")
        sp=" "+" ".join(a) if a else ""
        if tag in VOID: s.o.append(f"<{tag}{sp} />")
        else: s.o.append(f"<{tag}{sp}>"); s.stack.append(tag)
    def handle_startendtag(s,tag,attrs):
        s.handle_starttag(tag,attrs)
        if tag not in VOID: s.o.append(f"</{s.stack.pop()}>")
    def handle_endtag(s,tag):
        if tag in VOID: return
        s.o.append(f"</{tag}>"); s.stack and s.stack.pop()
    def handle_data(s,d):
        d=d.replace("{","{'{'}").replace("}","{'}'}").replace("<","&lt;")
        s.o.append(d)
def conv(h):
    p=P(); p.feed(h); return "".join(p.o)
html=open(SRC,encoding="utf8").read()
html=re.sub(r'<script type="application/ld\+json">.*?</script>','',html,flags=re.S)
body=html[html.find("<body>")+6:html.find("</body>")]
body=re.sub(r'<script[^>]*src=[^>]*></script>','',body)
# split
m1=body.find('<main'); m2=body.find('</main>')
pre=body[:m1]; main=body[m1:m2+7]; post=body[m2+7:]
inner=main[main.find('>')+1:-7]
# top-level chunks of main: canvas.sf + sections/divs
chunks=re.split(r'\n\s*\n+(?=<(?:section|div class="mq"))',inner)
names=["hero","statement","depth-rocket","services","marquee","reel","depth-astro","spiral","clients","warp","studio","platform","faq","closing"]
first=chunks[0]
sf=first[:first.find('<section')]
chunks[0]=first[first.find('<section'):]
chunks=[c.strip() for c in chunks if c.strip()]
print(len(chunks),"chunks")
assert len(chunks)==len(names),len(chunks)
def pascal(n): return "".join(w.capitalize() for w in n.split("-"))
def write(name,markup,desc):
    imp='/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- markup mirrors the source; images use art-directed <picture>/srcset and JS-driven lazy loading */\n' + 'import { cssVars } from "./css-vars";\n\n' if 'cssVars(' in markup else '/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- markup mirrors the source */\n'
    code=imp+f'// Converted from https://www.dozfx.com/ ({desc}). Behaviour is attached by /sites/dozfx/site.min.js.\nexport function {name}() {{\n  return (\n    <>\n{markup}\n    </>\n  );\n}}\n'
    open(f"{OUT}/{name}.tsx","w",encoding="utf8").write(code)
for n,c in zip(names,chunks): write(pascal(n),conv(c),n+" section")
# pre: veil..menu ; cookie bar & awwwards in post, footer
foot=post[post.find('<footer'):post.find('</footer>')+9]
rest=post[post.find('</footer>')+9:]
write("SiteChrome",conv(pre),"veil, header, menu")
write("Starfield",conv(sf),"starfield canvas")
write("SiteFooter",conv(foot),"footer")
write("SiteExtras",conv(rest),"cookie bar, awwwards badge")
# css
css=open(CSS,encoding="utf8").read()
css=re.sub(r'url\((fonts|img)/',lambda m:f'url(/sites/dozfx/{m.group(1)}/',css)
open("src/app/dozfx.css","w",encoding="utf8").write(css)
