/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- markup mirrors the source; images use art-directed <picture>/srcset and JS-driven lazy loading */
import { cssVars } from "./css-vars";

// Converted from https://www.dozfx.com/ (depth-rocket section). Behaviour is attached by /sites/dozfx/site.min.js.
export function DepthRocket() {
  return (
    <>
<section className="depth depth--seq depth--fade" data-depth="" aria-labelledby="dpa-t" style={cssVars({ "--fy": "50%" })}>
  <div className="depth__stage">
    <div className="depth__media"><picture><source media="(max-aspect-ratio:4/5)" type="image/avif" srcSet="/sites/dozfx/img/dp-rocket-p.avif?v=5b212da3" /><source media="(max-aspect-ratio:4/5)" type="image/webp" srcSet="/sites/dozfx/img/dp-rocket-p.webp?v=102bab1c" /><source type="image/avif" srcSet="/sites/dozfx/img/dp-rocket-sm.avif?v=60cde06e 800w, /sites/dozfx/img/dp-rocket-md.avif?v=75718f2e 1600w, /sites/dozfx/img/dp-rocket.avif?v=55ee107a 1920w" sizes="100vw" /><img src="/sites/dozfx/img/dp-rocket.webp?v=f435e679" srcSet="/sites/dozfx/img/dp-rocket-sm.webp?v=6141b45c 800w, /sites/dozfx/img/dp-rocket-md.webp?v=a1287f1f 1600w, /sites/dozfx/img/dp-rocket.webp?v=f435e679 1920w" sizes="100vw" alt="A white dozfx rocket with glowing engines racing through streaks of white and magenta light" width="1920" height="1080" loading="lazy" decoding="async" className="depth__img depth__img--s" /></picture><div className="depth__strips" aria-hidden="true"><i style={cssVars({ "--k": "0" })}></i><i style={cssVars({ "--k": "1" })}></i><i style={cssVars({ "--k": "2" })}></i><i style={cssVars({ "--k": "3" })}></i><i style={cssVars({ "--k": "4" })}></i><i style={cssVars({ "--k": "5" })}></i><i style={cssVars({ "--k": "6" })}></i><i style={cssVars({ "--k": "7" })}></i><i style={cssVars({ "--k": "8" })}></i><i style={cssVars({ "--k": "9" })}></i></div><canvas className="depth__seq" data-seq="/sites/dozfx/img/seq/rocket1" data-seq-n="60" data-seq-fy="0.5" aria-hidden="true"></canvas><span className="depth__scan" aria-hidden="true"></span><span className="depth__veil" aria-hidden="true"></span></div>
    <div className="depth__meta t-nano" aria-hidden="true"><span>Fig. 01 · Concept study</span><span className="tnum" data-depth-n="">000</span></div>
    <h2 className="depth__title" id="dpa-t" data-h=""><span className="wd"><span className="wi" style={cssVars({ "--i": "0" })}>Built</span></span> <span className="wd"><span className="wi" style={cssVars({ "--i": "1" })}>for</span></span><br /><span className="wd"><span className="wi" style={cssVars({ "--i": "2" })}>speed.</span></span></h2>
    <p className="depth__cap t-nano"><span>AI-assisted image study ·</span> <span>directed and refined by people</span></p>
  </div>
  <div className="depth__run" aria-hidden="true"></div>
</section>
    </>
  );
}
