import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TechnicalMatrix } from "@/components/TechnicalMatrix";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { CaseStudies } from "@/components/CaseStudies";
import { BuildLogPreview } from "@/components/BuildLogPreview";
import { AboutMe } from "@/components/AboutMe";
import { Contact } from "@/components/Contact";
import Link from "next/link";
import type { Metadata } from "next";
import { AI_POLICY_HREF } from "@/lib/aiPolicy";
import { BUILD_LOG_HREF, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";
import { HOME_DESCRIPTION, HOME_TITLE, homeJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  ...pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/", type: "profile" }),
  keywords: [
    "Ethan Suttor",
    "Electrical Engineering Portfolio",
    "PCB Design Portfolio",
    "Embedded Systems Portfolio",
    "STM32F405",
    "KiCad",
    "Betaflight",
    "FPGA",
    "VHDL",
    "CMOS VLSI",
    "ATmega328PB",
    "University of Louisville",
  ],
};

const footerLinks = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
];

const footerLinkClass = "inline-block py-3 text-sm text-on-surface-variant hover:text-primary transition-colors";

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-background text-on-background">
      <JsonLd data={homeJsonLd()} />
      <Header />

      <Hero />
      <AboutMe />
      <CaseStudies />
      <ExperienceTimeline />
      <TechnicalMatrix />
      <BuildLogPreview />
      <Contact />

      <footer className="border-t border-outline-variant px-5 sm:px-8 lg:px-16 py-10">
        <div className="mx-auto max-w-[1400px] flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-on-surface-variant">© {new Date().getFullYear()} Ethan Suttor</p>
          <nav aria-label="Elsewhere" className="flex flex-wrap items-center justify-center gap-x-6">
            {footerLinks.map((link) => (
              <a key={link.label} className={footerLinkClass} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
            <Link className={footerLinkClass} href="/projects">
              All projects
            </Link>
            <Link className={footerLinkClass} href={BUILD_LOG_HREF}>
              Build log
            </Link>
            <a className={footerLinkClass} href="/llms.txt">
              llms.txt
            </a>
            <Link className={footerLinkClass} href={AI_POLICY_HREF}>
              AI policy
            </Link>
            <a className={footerLinkClass} href="#top">
              ↑ Top
            </a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
