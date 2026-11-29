import { SectionHeading } from "@/components/SectionHeading";
import { experience as entries, type TimelineEntry } from "@/lib/profile";

function Entry({ entry, isLast }: { entry: TimelineEntry; isLast: boolean }) {
  return (
    <li className="relative grid grid-cols-[1.75rem_minmax(0,1fr)] md:grid-cols-[13rem_2.5rem_minmax(0,1fr)] gap-x-4 md:gap-x-6">
      {/* Date column (desktop) */}
      <div className="hidden md:block pt-1 text-right">
        <p className="text-sm text-on-surface tabular-nums">
          {entry.period ?? "Current"}
          <br />{" "}
          <span className="text-on-surface-variant">
            {entry.periodEnd ? `to ${entry.periodEnd}` : entry.active && entry.period ? "to now" : ""}
          </span>
        </p>
      </div>

      {/* The trace: a via per role, lit while the role is current */}
      <div className="relative flex justify-center">
        {!isLast && <span aria-hidden="true" className="absolute top-6 bottom-0 w-[3px] bg-trace rounded-full" />}
        <span
          aria-hidden="true"
          className={`relative z-10 mt-1 grid place-items-center w-5 h-5 rounded-full border-[3px] ${
            entry.active ? "border-primary bg-background" : "border-outline bg-background"
          }`}
        >
          <span className={`block w-1.5 h-1.5 rounded-full ${entry.active ? "bg-primary" : "bg-outline"}`} />
        </span>
      </div>

      <div className={isLast ? "pb-0" : "pb-16"}>
        <p className="text-sm text-on-surface-variant mb-2">
          {entry.type}
          <span className="md:hidden">
            {" · "}
            {entry.period ?? "current"}
            {entry.periodEnd ? ` to ${entry.periodEnd}` : entry.active && entry.period ? " to now" : ""}
          </span>
        </p>

        <h3 className="wrap-break-word font-semibold text-on-surface text-xl md:text-2xl leading-tight mb-2">{entry.role}</h3>
        <p className="text-on-surface font-semibold mb-5">
          {entry.company}
          {entry.location && <span className="text-on-surface-variant font-normal"> · {entry.location}</span>}
        </p>

        <p className="text-on-surface-variant leading-relaxed max-w-3xl mb-5">{entry.description}</p>

        {entry.highlights && (
          <ul className="max-w-3xl space-y-2 text-on-surface/85">
            {entry.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.6rem] block w-1.5 h-1.5 shrink-0 bg-outline" />
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export function ExperienceTimeline() {
  return (
    <section id="experience" className="relative py-28 md:py-36 px-5 sm:px-8 lg:px-16 bg-surface-container-low border-y border-outline-variant">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          title="Experience"
        />

        <ol className="max-w-5xl mx-auto">
          {entries.map((entry, i) => (
            <Entry key={i} entry={entry} isLast={i === entries.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
