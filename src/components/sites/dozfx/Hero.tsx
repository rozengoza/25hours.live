/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- markup mirrors the source; images use art-directed <picture>/srcset and JS-driven lazy loading */
import { cssVars } from "./css-vars";

// Converted from https://www.dozfx.com/ (hero section). Behaviour is attached by /sites/dozfx/site.min.js.
export function Hero() {
  return (
    <>
<section className="hero" aria-labelledby="hero-t" data-glow="">
  <div className="orb orb--glow" data-orb="0.12" style={cssVars({ "--x": "74%", "--y": "62%", "--sz": "86vmax" })} aria-hidden="true"><i className="orb__i" style={cssVars({ "--dr": "1" })}></i></div>
  <canvas className="hero__morph" data-morph="" aria-hidden="true"></canvas>
  <div className="hero__lite" aria-hidden="true"><img src="/sites/dozfx/img/hero-lite-1.webp?v=d7214a54" alt="" width="860" height="896" loading="lazy" decoding="async" style={cssVars({ "--k": "0" })} /><img src="/sites/dozfx/img/hero-lite-2.webp?v=32c1f0b0" alt="" width="860" height="896" loading="lazy" decoding="async" style={cssVars({ "--k": "1" })} /><img src="/sites/dozfx/img/hero-lite-3.webp?v=68dfc613" alt="" width="860" height="896" loading="lazy" decoding="async" style={cssVars({ "--k": "2" })} /></div>
  <div className="wrap">
    <h1 className="hero__title" id="hero-t" aria-label="We Sell Ideas." data-hero=""><span aria-hidden="true"><span className="wd"><span className="wi" style={cssVars({ "--i": "0" })}><span className="hc" style={cssVars({ "--c": "0", "--dx": "-0.58em" })}>W</span><span className="hc" style={cssVars({ "--c": "1", "--dx": "-0.47em" })}>e</span></span></span> <span className="wd"><span className="wi" style={cssVars({ "--i": "1" })}><span className="hc" style={cssVars({ "--c": "2", "--dx": "-0.37em" })}>S</span><span className="hc" style={cssVars({ "--c": "3", "--dx": "-0.26em" })}>e</span><span className="hc" style={cssVars({ "--c": "4", "--dx": "-0.16em" })}>l</span><span className="hc" style={cssVars({ "--c": "5", "--dx": "-0.05em" })}>l</span></span></span><br /><span className="wd"><span className="wi" style={cssVars({ "--i": "2" })}><span className="hc" style={cssVars({ "--c": "6", "--dx": "0.05em" })}>I</span><span className="hc" style={cssVars({ "--c": "7", "--dx": "0.16em" })}>d</span><span className="hc" style={cssVars({ "--c": "8", "--dx": "0.26em" })}>e</span><span className="hc" style={cssVars({ "--c": "9", "--dx": "0.37em" })}>a</span><span className="hc" style={cssVars({ "--c": "10", "--dx": "0.47em" })}>s</span><span className="acc"><span className="hc" style={cssVars({ "--c": "11", "--dx": "0.58em" })}>.</span></span></span></span></span></h1>
    <p className="hero__claim" data-hero=""><span className="wd"><span className="wi" style={cssVars({ "--i": "3" })}>Timeless</span></span><br /><span className="wd"><span className="wi" style={cssVars({ "--i": "4" })}><span className="o">Creatives.</span></span></span></p>
    <div className="row hero__cta"><a className="btn btn--primary " href="mailto:tshitiz@25hours.live" data-magnetic="" data-boost=""><span className="roll"><span>Let’s Talk!</span><span aria-hidden="true">Let’s Talk!</span></span><span className="btn__ico"><svg className="arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9 9 1M3 1h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></span></a><a className="btn btn--ghost " href="#about" data-magnetic=""><span className="roll"><span>More About Us</span><span aria-hidden="true">More About Us</span></span><span className="btn__ico"><svg className="arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9 9 1M3 1h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></span></a></div>
    <div className="hero__foot t-micro">
      <span className="hf-a scroll-cue dim" aria-hidden="true"><i></i>Scroll</span>
      <span className="hf-c t-nano dim">Pulchowk, Lalitpur · Camp Hill, PA</span>
    </div>
  </div>
</section>
    </>
  );
}
