import type { Metadata } from "next";
import { Archivo, Hanken_Grotesk, Martian_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "@/lib/seo";
import { NavHistory } from "@/components/NavHistory";
import "./globals.css";

const display = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["wdth"],
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  axes: ["wdth"],
  display: "swap",
});

/**
 * Site-wide defaults. Every page sets its own title, description, canonical
 * and Open Graph block through pageMetadata() in lib/seo.ts; these only apply
 * to routes that don't (the 404 page).
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
  applicationName: SITE_NAME,
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  publisher: PERSON_NAME,
  category: "Electrical Engineering",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased font-sans">
        {children}
        <NavHistory />
        {/* Both no-op in development and on non-Vercel hosts, so they don't
            need to be conditionally rendered. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
