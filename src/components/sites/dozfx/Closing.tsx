/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- markup mirrors the source; images use art-directed <picture>/srcset and JS-driven lazy loading */
import { cssVars } from "./css-vars";

// Converted from https://www.dozfx.com/ (closing section). Behaviour is attached by /sites/dozfx/site.min.js.
export function Closing() {
  return (
    <>
<section className="section closing closing--planet" aria-labelledby="closing-t" data-glow="">
  <div className="closing__stage" aria-hidden="true"><canvas className="planet" data-planet="" aria-hidden="true"></canvas><div className="planet__veil" aria-hidden="true"></div></div>
  <div className="closing__scroll"><div className="wrap closing__pin"><div className="closing__grid">
  <div className="closing__head stack-7"><p className="label"><span className="label__rule" aria-hidden="true"></span><span data-scramble="">Start a project</span></p>
  <h2 className="closing__title" id="closing-t" data-h=""><span className="wd"><span className="wi" style={cssVars({ "--i": "0" })}>Dare</span></span> <span className="wd"><span className="wi" style={cssVars({ "--i": "1" })}>to</span></span><br /><span className="wd"><span className="wi" style={cssVars({ "--i": "2" })}>be</span></span> <span className="wd"><span className="wi" style={cssVars({ "--i": "3" })}>rare.</span></span></h2></div>
  <div className="closing__body stack-6" data-rv=""><p className="t-lead dim measure">Brief us from anywhere. Even from orbit. A real person reads every brief and gets back to you within 12 hours.</p>
  <div className="row"><a className="btn btn--primary " href="https://chat.dozfx.io/" target="_blank" rel="noopener" data-magnetic="" data-boost=""><span className="roll"><span>Start a brief</span><span aria-hidden="true">Start a brief</span></span><span className="btn__ico"><svg className="arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9 9 1M3 1h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></span></a><a className="btn btn--ghost " href="https://www.dozfx.com/contact#book" data-magnetic=""><span className="roll"><span>Book an intro call</span><span aria-hidden="true">Book an intro call</span></span><span className="btn__ico"><svg className="arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9 9 1M3 1h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></span></a></div></div>
  
</div></div></div></section>
    </>
  );
}
