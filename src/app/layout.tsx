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
  title: "25 Hours | Creative Marketing Agency from Nepal",
  description:
    "At 25 Hours, we go beyond the conventional branding, advertising, and marketing strategies to come up with something that is out of the box.",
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
