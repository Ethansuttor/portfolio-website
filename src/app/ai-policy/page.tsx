import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SubpageFooter, SubpageNav } from "@/components/SubpageNav";
import { AI_POLICY_HREF, AI_POLICY_SECTIONS, AI_POLICY_STATEMENT, AI_POLICY_UPDATED } from "@/lib/aiPolicy";
import { AI_POLICY_DESCRIPTION, AI_POLICY_TITLE, aiPolicyJsonLd, pageMetadata } from "@/lib/seo";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: AI_POLICY_TITLE,
  description: AI_POLICY_DESCRIPTION,
  path: AI_POLICY_HREF,
});

const linkClass = "text-primary underline-offset-4 hover:underline";
const headingClass = "display-title font-semibold text-on-surface text-lg md:text-xl leading-tight mb-4";
const bodyClass = "text-on-surface/85 text-sm md:text-base leading-relaxed";

const updatedLabel = new Date(AI_POLICY_UPDATED).toLocaleDateString("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export default function AiPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <JsonLd data={aiPolicyJsonLd()} />

      <SubpageNav backHref="/" backLabel="Home" label="AI policy" />

      <header className="mask-texture px-5 sm:px-8 lg:px-16 pt-20 pb-16 border-b border-outline-variant">
        <div className="mx-auto max-w-[1400px]">
          <h1 className="display text-on-surface text-[min(11vw,4.5rem)] sm:text-[clamp(2.4rem,6vw,4.5rem)] mb-6">AI policy</h1>
          <p className="text-on-surface text-lg md:text-xl max-w-2xl">{AI_POLICY_STATEMENT}</p>
          <p className="mt-3 text-sm text-on-surface-variant">
            Last updated <time dateTime={AI_POLICY_UPDATED}>{updatedLabel}</time>
          </p>
        </div>
      </header>

      <div className="px-5 sm:px-8 lg:px-16 py-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl flex flex-col gap-10">
            {AI_POLICY_SECTIONS.map((section) => (
              <section key={section.title}>
                <h2 className={headingClass}>{section.title}</h2>
                <ul className="flex flex-col gap-3">
                  {section.items.map((item) => (
                    <li key={item} className={`flex gap-3 ${bodyClass}`}>
                      <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <section>
              <h2 className={headingClass}>For crawlers</h2>
              <p className={bodyClass}>
                <a href="/robots.txt" className={linkClass}>
                  robots.txt
                </a>{" "}
                blocks the AI training crawlers I know of and sets the shared no-training signal. If a crawler
                isn&apos;t listed there, this policy still applies to it.
              </p>
            </section>

            <section>
              <h2 className={headingClass}>Asking for permission</h2>
              <p className={bodyClass}>
                Email me at{" "}
                <a href={`mailto:${EMAIL}`} className={linkClass}>
                  {EMAIL}
                </a>{" "}
                and say what you want to use and what it&apos;s for.
              </p>
            </section>
          </div>
        </div>
      </div>

      <SubpageFooter backHref="/" backLabel="Back to home" />
    </main>
  );
}
