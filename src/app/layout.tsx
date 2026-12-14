import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./dozfx.css";
import "./theme.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "25 Hours | Creative Marketing Agency from Nepal",
  description:
    "At 25 Hours, we go beyond the conventional branding, advertising, and marketing strategies to come up with something that is out of the box.",
  icons: { icon: "/sites/dozfx/img/25hours-icon.svg" },
  manifest: "/sites/dozfx/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body suppressHydrationWarning>
        <div id="pre" aria-hidden="true">
          <div className="pre__half pre__half--t" />
          <div className="pre__half pre__half--b" />
          <div className="pre__mid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pre__logo" src="/sites/dozfx/img/25hours-logo.webp" alt="" width="170" height="110" />
            <div className="pre__num"><span className="pre__n">0</span><small>%</small></div>
            <div className="pre__bar"><i /></div>
            <div className="pre__tag">Timeless creatives</div>
          </div>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('pre-lock');var b=function(e){if(d.classList.contains('pre-lock')){e.preventDefault()}else{['wheel','touchmove','keydown'].forEach(function(t){window.removeEventListener(t,b)})}};window.addEventListener('wheel',b,{passive:false});window.addEventListener('touchmove',b,{passive:false});window.addEventListener('keydown',function(e){if(d.classList.contains('pre-lock')&&[' ','ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].indexOf(e.key)>-1)e.preventDefault()})})()",
          }}
        />
        <noscript>
          <style>{"#pre{display:none!important}"}</style>
        </noscript>
        {children}
        <Script src="/sites/dozfx/preloader.js" strategy="afterInteractive" />
        <Script src="/sites/dozfx/site.min.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
