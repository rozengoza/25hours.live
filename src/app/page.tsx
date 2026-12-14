import { SiteChrome } from "@/components/sites/dozfx/SiteChrome";
import { Hero } from "@/components/sites/dozfx/Hero";
import { Statement } from "@/components/sites/dozfx/Statement";
import { DepthRocket } from "@/components/sites/dozfx/DepthRocket";
import { Services } from "@/components/sites/dozfx/Services";
import { Marquee } from "@/components/sites/dozfx/Marquee";
import { Reel } from "@/components/sites/dozfx/Reel";
import { DepthAstro } from "@/components/sites/dozfx/DepthAstro";
import { Spiral } from "@/components/sites/dozfx/Spiral";
import { Clients } from "@/components/sites/dozfx/Clients";
import { Warp } from "@/components/sites/dozfx/Warp";
import { Studio } from "@/components/sites/dozfx/Studio";
import { Platform } from "@/components/sites/dozfx/Platform";
import { Faq } from "@/components/sites/dozfx/Faq";
import { Closing } from "@/components/sites/dozfx/Closing";
import { SiteFooter } from "@/components/sites/dozfx/SiteFooter";
import { SiteExtras } from "@/components/sites/dozfx/SiteExtras";

export default function Home() {
  return (
    <>
      <SiteChrome />
      <main id="main" className="page">
        <Hero />
        <Statement />
        <DepthRocket />
        <Services />
        <Marquee />
        <Reel />
        <DepthAstro />
        <Spiral />
        <Clients />
        <Warp />
        <Studio />
        <Platform />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
      <SiteExtras />
    </>
  );
}
