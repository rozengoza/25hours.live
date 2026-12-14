/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- markup mirrors the source */
import { ReelOpener } from "./ReelOpener";

// Converted from https://www.dozfx.com/ (reel section). Behaviour is attached by /sites/dozfx/site.min.js.
export function Reel() {
  return (
    <>
<section className="section reel" id="work" aria-labelledby="reel-t"><div className="wrap">
  <div className="between reel__head"><p className="label"><span data-scramble="">Our work</span></p><a className="link link--under" href="#work">Our work never brags, but it sure loves to speak for itself. <svg className="arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9 9 1M3 1h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></a></div>
  <a className="reel__frame" href="#work" data-cursor="Play" data-reel-frame="" aria-label="Play reel: our work"><picture><source type="image/avif" srcSet="/sites/dozfx/img/home-teaser-sm.avif?v=990379ff 640w, /sites/dozfx/img/home-teaser.avif?v=7b1a0259 1280w" sizes="(min-width:1024px) 1080px, 100vw" /><img src="/sites/dozfx/img/home-teaser.webp?v=ca00a9c7" srcSet="/sites/dozfx/img/home-teaser-sm.webp?v=13df3548 640w, /sites/dozfx/img/home-teaser.webp?v=ca00a9c7 1280w" sizes="(min-width:1024px) 1080px, 100vw" alt="" width="1280" height="720" loading="lazy" decoding="async" /></picture><video muted loop playsInline preload="none" poster="/sites/dozfx/img/home-teaser.webp?v=ca00a9c7" data-src="/sites/dozfx/video/home-teaser-desktop.mp4?v=05bec777" data-src-mobile="/sites/dozfx/video/home-teaser-mobile.mp4?v=3c5e32bd" aria-hidden="true"></video><ReelOpener /></a>
  <h2 className="sr-only" id="reel-t">Our work</h2>
</div></section>
    </>
  );
}
