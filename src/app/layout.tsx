import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./dozfx.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "dozfx — Digital Creative Studio in Limassol, Cyprus",
  description:
    "dozfx is a digital creative studio in Limassol, Cyprus: brand identity, websites, campaigns and AI visibility. Human taste, machine speed.",
  icons: { icon: "/sites/dozfx/img/icon.svg", apple: "/sites/dozfx/img/apple-touch-icon.png" },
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
        {children}
        <Script src="/sites/dozfx/site.min.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
