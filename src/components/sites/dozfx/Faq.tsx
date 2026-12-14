/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- markup mirrors the source; images use art-directed <picture>/srcset and JS-driven lazy loading */
import { cssVars } from "./css-vars";

// Converted from https://www.dozfx.com/ (faq section). Behaviour is attached by /sites/dozfx/site.min.js.
export function Faq() {
  return (
    <>
<section className="section" aria-labelledby="faq-t"><div className="wrap grid" style={{ rowGap: "var(--s-7)" }}>
  <div className="c-1-4 stack-5 sticky-col"><p className="label"><span data-scramble="">Questions</span></p><h2 className="f-display t-h1" id="faq-t" data-h=""><span className="wd"><span className="wi" style={cssVars({ "--i": "0" })}>Good</span></span> <span className="wd"><span className="wi" style={cssVars({ "--i": "1" })}>to</span></span> <span className="wd"><span className="wi" style={cssVars({ "--i": "2" })}>know.</span></span></h2></div>
  <div className="c-5-12"><div className="faq"><details><summary>What is a creative orchestration layer?<span className="pm" aria-hidden="true"></span></summary><div className="a">It is dozfx.io, the platform behind every dozfx project: not an agency and not a tool, but the layer between both. Your brief comes in there; the studio then picks the specialists, tools and AI models it needs, directs the inputs and checks every output before it reaches you. AI processes and accelerates; people direct, validate and deliver.</div></details><details><summary>What kind of companies do you work with?<span className="pm" aria-hidden="true"></span></summary><div className="a">Payments and fintech, fraud and risk, events, automotive and motorsport, fashion and beauty, hospitality and travel, food and drink, e-commerce, architecture, art and culture. Some are start-ups, some are international groups. What they share: they care how they look.</div></details><details><summary>Where are you based?<span className="pm" aria-hidden="true"></span></summary><div className="a">In Limassol, Cyprus. We work with clients worldwide, remotely and on site, and we travel for shoots and workshops.</div></details><details><summary>How do you use AI?<span className="pm" aria-hidden="true"></span></summary><div className="a">As a production tool: research, variations, formats and checks. Ideas, decisions and the final look stay with people. Every result passes through human hands.</div></details><details><summary>Who will I work with?<span className="pm" aria-hidden="true"></span></summary><div className="a">With Joe, our creative lead, from the first call to the last file, plus the specialists your project needs. No account managers in between.</div></details></div></div>
</div></section>
    </>
  );
}
