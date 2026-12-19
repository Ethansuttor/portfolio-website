import Image from "next/image";
import Link from "next/link";
import { BUILD_LOG_HREF, GITHUB_URL, LINKEDIN_URL, RESUME_HREF } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

/**
 * Parts called out on the hero photo. x/y are percentages of hero-iris-v2.jpg,
 * placed by mapping each part's footprint position in the IRIS v2 KiCad layout
 * onto the photo through the four mounting holes. `side` is which way the label
 * reaches from its probe point. `mobile: false` drops a callout below `sm`,
 * where eight labels would bury the board.
 */
const callouts = [
  { x: 45.1, y: 40.1, side: "left", dy: 5, ref: "U4", part: "STM32F405", note: "168 MHz Cortex-M4" },
  { x: 57.1, y: 17.6, side: "right", dy: -14, ref: "J2", part: "USB-C", note: "Flashing and config", mobile: false },
  { x: 26.4, y: 32.8, side: "right", dy: -45, ref: "U8", part: "SPA06-003", note: "Barometer", mobile: false },
  { x: 64.8, y: 34.5, side: "right", dy: -20, ref: "U3", part: "W25Q128JV", note: "16 MB blackbox flash", mobile: false },
  { x: 78.6, y: 45.6, side: "left", dy: 55, ref: "J1", part: "Camera", note: "H501A on UART5", mobile: false },
  { x: 53.3, y: 49.2, side: "left", dy: 32, ref: "U7", part: "BMI270", note: "6-axis IMU" },
  { x: 40.1, y: 61.3, side: "right", dy: 28, ref: "U6", part: "TPS5450", note: "Pack to 5 V, sized for 3 A" },
  { x: 20.4, y: 67.7, side: "right", dy: 50, ref: "J4", part: "GPS", note: "GPS and compass port", mobile: false },
] as const;

/** Copper routed across the background at 45°, each ending on a pad. Kept to
 *  the margins and the gutter between columns so none of it runs under text. */
const traces = [
  { d: "M-10 842 H300 L340 802 H560", pad: [560, 802] },
  { d: "M-10 876 H420 L452 844 H690", pad: [690, 844] },
  { d: "M1450 300 H1418 L1398 320 V540", pad: [1398, 540] },
  { d: "M1450 866 H1190 L1150 826 H960", pad: [960, 826] },
  { d: "M1010 -10 V26 L1062 78 H1200", pad: [1200, 78] },
  { d: "M1060 -10 V10 L1098 48 H1240", pad: [1240, 48] },
  { d: "M26 -10 V150", pad: [26, 150] },
] as const;

/** The two traces in the middle gutter, which used to run up through the nav
 *  links. They now start on a pad just under the nav, and sit in a top-anchored
 *  layer: with the centred `slice` crop, a wide window would pull y=96 up under
 *  the 72px nav. */
const gutterTraces = [
  { d: "M712 96 V380 L690 402 V560", pad: [690, 560], start: [712, 96] },
  { d: "M738 96 V300", pad: [738, 300], start: [738, 96] },
] as const;

function Pad({ at, delay }: { at: readonly [number, number]; delay: number }) {
  return (
    <circle
      cx={at[0]}
      cy={at[1]}
      r={7}
      className="trace-pad"
      fill="var(--background)"
      stroke="var(--primary)"
      strokeOpacity={0.45}
      strokeWidth={3}
      style={{ animationDelay: `${delay}ms` }}
    />
  );
}

function TraceLayer({
  routes,
  align,
  first = 0,
}: {
  routes: readonly { d: string; pad: readonly [number, number]; start?: readonly [number, number] }[];
  align: "xMidYMid" | "xMidYMin";
  /** Index of the first route in the overall draw order, for staggering. */
  first?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block"
      viewBox="0 0 1440 900"
      preserveAspectRatio={`${align} slice`}
      fill="none"
    >
      {routes.map((t, n) => {
        const i = first + n;
        return (
          <g key={t.d}>
            <path
              d={t.d}
              pathLength={1}
              className="trace-route"
              stroke="var(--trace)"
              strokeWidth={3}
              strokeLinejoin="round"
              style={{ animationDelay: `${i * 90}ms` }}
            />
            {t.start && <Pad at={t.start} delay={i * 90} />}
            <Pad at={t.pad} delay={1300 + i * 90} />
          </g>
        );
      })}
    </svg>
  );
}

function HeroTraces() {
  return (
    <>
      <TraceLayer routes={traces} align="xMidYMid" />
      <TraceLayer routes={gutterTraces} align="xMidYMin" first={traces.length} />
    </>
  );
}

function BoardPhoto() {
  return (
    <figure className="relative w-full max-w-[640px] mx-auto lg:mr-0">
      <div className="@container relative aspect-square rounded-md overflow-hidden border border-outline-variant">
        <Image
          src="/assets/hero-iris-v2.jpg"
          alt="IRIS, the v2 STM32F405 flight controller I designed: a 55 mm square black board powered over USB-C with its status LED lit"
          fill
          priority
          sizes="(max-width: 1024px) 92vw, 640px"
          className="object-cover"
        />
        {/* Pull the photo's dark table edge into the page. */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_30px_rgba(10,28,20,0.85)]" />

        {/* The query is in rem, so it trips when the text is scaled up, not just
            when the photo is small: from about 125% text on a 375px phone the labels would
            cover the board and run off its edges, so they step aside. */}
        <div className="@max-[17rem]:hidden">
          {callouts.map((c, i) => (
            <div
              key={c.ref}
              className={`callout absolute ${"mobile" in c && !c.mobile ? "hidden sm:block" : ""}`}
              style={{ left: `${c.x}%`, top: `${c.y}%`, animationDelay: `${1100 + i * 160}ms` }}
            >
              <span className="absolute -left-[6px] -top-[6px] block w-3 h-3 rounded-full border-2 border-primary bg-background" />
              {/* When the label sits above or below its part, a short upright leader joins the dot to the label's line. */}
              {Math.abs(c.dy) > 12 && (
                <span
                  className={`absolute w-px bg-primary/80 ${c.side === "left" ? "-left-2" : "left-2"}`}
                  style={{ top: Math.min(0, c.dy), height: Math.abs(c.dy) }}
                />
              )}
              <span
                className={`absolute top-0 flex items-center ${c.side === "left" ? "right-2 flex-row-reverse" : "left-2"}`}
                style={{ transform: `translateY(calc(-50% + ${c.dy}px))` }}
              >
                <span className="block w-4 sm:w-8 h-px bg-primary/80" />
                {/* Capped by the photo's width too (cqw), so at large text sizes labels wrap instead of running off it. */}
                <span className="w-max max-w-[min(11rem,42cqw)] rounded-sm border border-primary/50 bg-background px-2 py-1 sm:px-2.5 sm:py-1.5">
                  <span className="silk block text-[0.6875rem] text-primary leading-tight">
                    {c.ref} · {c.part}
                  </span>{" "}
                  <span className="hidden sm:block text-[0.72rem] text-on-surface/85 leading-tight mt-0.5">
                    {c.note}
                  </span>
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <figcaption className="mt-4 text-sm text-on-surface-variant">
        IRIS, my second flight controller, running on the bench. It is 55 mm square, about half the board of v1, which flies now.{" "}
        <Link href={BUILD_LOG_HREF} className="text-primary underline-offset-4 hover:underline">
          Read the build log
        </Link>
      </figcaption>
    </figure>
  );
}

const facts = [
  { label: "Working", value: "Project engineer (part-time), Gaylor Electric" },
  { label: "Most interested in", value: "PCB design, embedded firmware" },
];

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden mask-texture pt-28 pb-20 px-5 sm:px-8 lg:px-16">
      <HeroTraces />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-12 items-center">
        <div>
          <p className="text-on-surface-variant mb-6">Electrical engineering student, University of Louisville</p>

          {/* Sized off the viewport alone so the name still fits at 200% text size. */}
          <h1 className="display uppercase text-on-surface text-[min(12.4vw,7rem)] lg:text-[min(6.6vw,7rem)]">
            <span className="block">Ethan</span>{" "}
            <span className="block">Suttor</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg sm:text-xl md:text-[1.35rem] leading-snug text-on-surface">
            I&apos;m a senior electrical engineering student at the University of Louisville, graduating December 2027. I
            design PCBs and embedded systems, and I&apos;m looking for a Summer 2027 internship in PCB design or embedded
            hardware. The board in the photo is IRIS, a drone flight controller I designed in KiCad.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-gold px-6 py-3.5 text-[0.95rem]">
              See my projects
            </a>
            <a href={RESUME_HREF} download className="btn-ghost px-6 py-3.5 text-[0.95rem]">
              Download resume
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn-ghost w-[50px] h-[50px]">
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn-ghost w-[50px] h-[50px]">
              <LinkedInIcon className="w-[18px] h-[18px]" />
            </a>
          </div>

          <dl className="mt-12 pt-6 border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-xl">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-on-surface-variant mb-1">
                  {f.label}
                  <span className="sr-only">:</span>
                </dt>{" "}
                <dd className="text-on-surface text-[0.95rem]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <BoardPhoto />
      </div>
    </section>
  );
}
