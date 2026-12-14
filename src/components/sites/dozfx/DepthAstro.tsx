/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- markup mirrors the source; images use art-directed <picture>/srcset and JS-driven lazy loading */
import { cssVars } from "./css-vars";

// Converted from https://www.dozfx.com/ (depth-astro section). Behaviour is attached by /sites/dozfx/site.min.js.
export function DepthAstro() {
  return (
    <>
<section className="depth depth--seq depth--fade" data-depth="" aria-labelledby="dpb-t" style={cssVars({ "--fy": "30%" })}>
  <div className="depth__stage">
    <div className="depth__media"><picture><source media="(max-aspect-ratio:4/5)" type="image/avif" srcSet="/sites/dozfx/img/dp-astrotaste-p.avif?v=d5856d14" /><source media="(max-aspect-ratio:4/5)" type="image/webp" srcSet="/sites/dozfx/img/dp-astrotaste-p.webp?v=86404ec7" /><source type="image/avif" srcSet="/sites/dozfx/img/dp-astrotaste-sm.avif?v=6510d00c 800w, /sites/dozfx/img/dp-astrotaste-md.avif?v=e5c51f1b 1600w, /sites/dozfx/img/dp-astrotaste.avif?v=d504748d 1920w" sizes="100vw" /><img src="/sites/dozfx/img/dp-astrotaste.webp?v=eb3ceef2" srcSet="/sites/dozfx/img/dp-astrotaste-sm.webp?v=01a6e01c 800w, /sites/dozfx/img/dp-astrotaste-md.webp?v=e4162644 1600w, /sites/dozfx/img/dp-astrotaste.webp?v=eb3ceef2 1920w" sizes="100vw" alt="An astronaut in a white suit with the dozfx patch, seated in a white lounge chair in front of glowing magenta light bars" width="1920" height="1080" loading="lazy" decoding="async" className="depth__img depth__img--s" /></picture><div className="depth__strips" aria-hidden="true"><i style={cssVars({ "--k": "0" })}></i><i style={cssVars({ "--k": "1" })}></i><i style={cssVars({ "--k": "2" })}></i><i style={cssVars({ "--k": "3" })}></i><i style={cssVars({ "--k": "4" })}></i><i style={cssVars({ "--k": "5" })}></i><i style={cssVars({ "--k": "6" })}></i><i style={cssVars({ "--k": "7" })}></i><i style={cssVars({ "--k": "8" })}></i><i style={cssVars({ "--k": "9" })}></i></div><canvas className="depth__seq" data-seq="/sites/dozfx/img/seq/astrot1" data-seq-n="60" data-seq-fy="0.3" aria-hidden="true"></canvas><span className="depth__scan" aria-hidden="true"></span><span className="depth__veil" aria-hidden="true"></span></div>
    <div className="depth__meta t-nano" aria-hidden="true"><span>Fig. 02 · Portrait study</span><span className="tnum" data-depth-n="">000</span></div>
    <h2 className="depth__title" id="dpb-t" data-h=""><span className="wd"><span className="wi" style={cssVars({ "--i": "0" })}>Made</span></span> <span className="wd"><span className="wi" style={cssVars({ "--i": "1" })}>with</span></span><br /><span className="wd"><span className="wi" style={cssVars({ "--i": "2" })}>taste.</span></span></h2>
    <p className="depth__cap t-nano"><span>Character, light and colour ·</span> <span>AI-assisted, art-directed</span></p>
  </div>
  <div className="depth__run" aria-hidden="true"></div>
</section>
    </>
  );
}
