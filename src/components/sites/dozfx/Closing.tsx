/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- markup mirrors the source; images use art-directed <picture>/srcset and JS-driven lazy loading */
import { cssVars } from "./css-vars";

// Converted from https://www.dozfx.com/ (closing section). Behaviour is attached by /sites/dozfx/site.min.js.
export function Closing() {
  return (
    <>
<section className="section closing closing--planet" id="contact" aria-labelledby="closing-t" data-glow="">
  <div className="closing__stage" aria-hidden="true"><canvas className="planet" data-planet="" aria-hidden="true"></canvas><div className="planet__veil" aria-hidden="true"></div></div>
  <div className="closing__scroll"><div className="wrap closing__pin"><div className="closing__grid">
  <div className="closing__head stack-7"><p className="label"><span className="label__rule" aria-hidden="true"></span><span data-scramble="">Have a Project In Mind?</span></p>
  <h2 className="closing__title" id="closing-t" data-h=""><span className="wd"><span className="wi" style={cssVars({ "--i": "0" })}>Bring</span></span><br /><span className="wd"><span className="wi" style={cssVars({ "--i": "1" })}>It</span></span> <span className="wd"><span className="wi" style={cssVars({ "--i": "2" })}>On!</span></span></h2></div>
  <div className="closing__body stack-6" data-rv=""><p className="t-lead dim measure">Swing by for some coffee: Pulchowk, Lalitpur, Nepal, or 3314 Market St, Camp Hill, PA 17011, US.</p>
  <div className="row"><a className="btn btn--primary " href="mailto:tshitiz@25hours.live" data-magnetic="" data-boost=""><span className="roll"><span>Let’s Talk!</span><span aria-hidden="true">Let’s Talk!</span></span><span className="btn__ico"><svg className="arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9 9 1M3 1h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></span></a><a className="btn btn--ghost " href="#about" data-magnetic=""><span className="roll"><span>More About Us</span><span aria-hidden="true">More About Us</span></span><span className="btn__ico"><svg className="arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9 9 1M3 1h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></span></a></div></div>
  
</div></div></div></section>
    </>
  );
}
