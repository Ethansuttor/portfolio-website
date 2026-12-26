/**
 * /llms.txt and /llms-full.txt (https://llmstxt.org), built from the same data
 * the pages render so they can't drift from the site.
 *
 * llms.txt is the short index: who Ethan is and an annotated link to every page.
 * llms-full.txt is the whole portfolio as one Markdown file, so an agent can
 * read everything in a single fetch.
 */
import { AI_POLICY_HREF, AI_POLICY_STATEMENT } from "@/lib/aiPolicy";
import { allProjects, type Project } from "@/lib/projects";
import { buildLog, buildStatus, type LogBlock } from "@/lib/buildLog";
import { experience, skillCategories } from "@/lib/profile";
import { abs, BUILD_LOG_MODIFIED, BUILD_LOG_PUBLISHED, BUILD_LOG_TOPICS, SITE_LAST_MODIFIED } from "@/lib/seo";
import {
  BUILD_LOG_HREF,
  EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
  JOB_TITLE,
  KNOWS_ABOUT,
  LINKEDIN_URL,
  PERSON_NAME,
  RESUME_HREF,
  SCHOOL_NAME,
} from "@/lib/site";

const SUMMARY =
  `${PERSON_NAME} is a senior Electrical Engineering student at the ${SCHOOL_NAME} ` +
  "(Louisville, Kentucky, USA). He works on the hardware side: PCB design in KiCad, embedded firmware in C " +
  "on STM32 and AVR microcontrollers, FPGA design in VHDL, and CMOS VLSI layout. His flagship project is a " +
  "custom STM32F405 drone flight controller that he designed, assembled, wrote a Betaflight target for, and flew.";

/** Goes at the top of both files: they're the easiest copy of the site to scrape. */
const USAGE =
  `Usage: ${AI_POLICY_STATEMENT} That includes this file. Reading it to answer someone's question is fine. ` +
  `Full policy: ${abs(AI_POLICY_HREF)}`;

const CONTACT = [
  `- Email: ${EMAIL}`,
  `- GitHub: ${GITHUB_URL}`,
  `- LinkedIn: ${LINKEDIN_URL}`,
  `- Instagram: ${INSTAGRAM_URL}`,
  `- Resume (PDF): ${abs(RESUME_HREF)}`,
  `- Website: ${abs("/")}`,
];

const period = (e: (typeof experience)[number]) =>
  e.period ? `${e.period} to ${e.periodEnd ?? (e.active ? "present" : e.period)}` : e.active ? "current" : "";

const projectUrl = (p: Project) => abs(`/projects/${p.slug}`);

export function llmsTxt() {
  const lines = [
    `# ${PERSON_NAME}: Electrical Engineering Portfolio`,
    "",
    `> ${SUMMARY}`,
    "",
    USAGE,
    "",
    `Role: ${JOB_TITLE}. Currently a part-time project engineer at Gaylor Electric.`,
    "",
    `Key skills: ${KNOWS_ABOUT.join(", ")}, Tanner EDA, Xilinx Vivado, SPI/UART/PWM, DMA and timers, Python, MATLAB.`,
    "",
    "## Contact",
    "",
    ...CONTACT,
    "",
    "## Projects",
    "",
    ...allProjects.map((p) => `- [${p.title}](${projectUrl(p)}): ${p.seoDescription}`),
    "",
    "## Build log",
    "",
    `- [Flight Controller Build Log](${abs(BUILD_LOG_HREF)}): Dated engineering log of the STM32F405 flight controller, ${BUILD_LOG_PUBLISHED} to ${BUILD_LOG_MODIFIED}. Covers ${BUILD_LOG_TOPICS.slice(0, 6).join(", ")}.`,
    ...buildLog.map((e) => `  - [${e.date}: ${e.title}](${abs(BUILD_LOG_HREF)}#${e.slug}): ${e.standfirst}`),
    "",
    "## Experience",
    "",
    ...experience.map((e) => `- ${e.role}, ${e.company} (${period(e)})`),
    "",
    "## Optional",
    "",
    `- [Full portfolio as one Markdown file](${abs("/llms-full.txt")}): every project, the experience, skills and the full build log text`,
    `- [All projects](${abs("/projects")}): index page with every project card`,
    `- [Home page](${abs("/")}): about, experience, skills and contact`,
    `- [Resume PDF](${abs(RESUME_HREF)})`,
    "",
  ];
  return lines.join("\n");
}

function blockToMarkdown(block: LogBlock) {
  switch (block.kind) {
    case "text":
      return block.text;
    case "list":
      return block.items.map((i) => `- ${i}`).join("\n");
    case "code":
      return `${block.caption ? `${block.caption}:\n\n` : ""}\`\`\`\n${block.code}\n\`\`\``;
    case "callout":
      return `> **${block.label}:** ${block.text}`;
  }
}

function projectSection(p: Project) {
  const out = [
    `### ${p.title}`,
    "",
    `- URL: ${projectUrl(p)}`,
    `- Type: ${p.tag}`,
    ...(p.githubHref ? [`- Source code: ${p.githubHref}`] : []),
    ...(p.blogHref ? [`- Build log: ${abs(p.blogHref)}`] : []),
    `- Key parts and tools: ${p.techStack.map((c) => `${c.category}: ${c.label}`).join("; ")}`,
    `- Published: ${p.datePublished}; last updated: ${p.dateModified}`,
    "",
    `**Summary.** ${p.summary}`,
    "",
    `**Overview.** ${p.description}`,
  ];
  if (p.objective) out.push("", `**Objective.** ${p.objective}`);
  if (p.technicalDetails?.length) {
    out.push("", "**Technical details:**", "", ...p.technicalDetails.map((d) => `- **${d.label}:** ${d.detail}`));
  }
  if (p.architecture) out.push("", `**Architecture.** ${p.architecture}`);
  if (p.iteration) out.push("", `**Result.** ${p.iteration}`);
  return out.join("\n");
}

/** The debugging lessons from the log, summarised up front so an agent
 *  doesn't have to read every entry to find them. */
const KEY_FINDINGS = [
  "**ADC read 0 V because of a DMA stream collision (Aug 19, 2026).** On the STM32F405, Betaflight's ADC1 and the gyro's SPI1 default to the same DMA stream. SPI1 claims it first and `adc_stm32f4xx.c` silently returns without an error, while the internal Vref/temperature channels (no DMA) look healthy. Fix: `#define ADC1_DMA_OPT 1` (ADC1 on DMA2 Stream 4) in the ETHANF405 target. Lesson: check every DMA user, not only the motors.",
  "**The \"dead\" blackbox flash was a missing driver table entry (Sep 14, 2026).** `flash_info` printed all zeros, so the GD25Q16E chip was assumed dead. A debug build showed it answering `C8 40 15` (correct JEDEC ID); Betaflight 4.5.5 does not list that ID, so the driver discarded it. Fix: add `{ 0xC84015, 104, 50, 32, 256 }` to the table in `flash_m25p16.c` (geometry copied from the W25Q16 entry). Not upstream, so it is re-applied on every clean build.",
  "**A 3 Ω reading to ground was a probe on a capacitor pad, not a dead board.** Probing 0.5 mm-pitch MCU pins while powered cracked capacitor C12; removing it fixed the board. Lesson: power the board and observe before declaring a part dead.",
  "**First-flight flips stopped after a frame rebuild plus a motor direction and orientation check (Oct 20, 2026).** Two changes were made at once, so the cause was never isolated; direction or orientation is the likely one. A props-off tilt test before the first arm would have caught either.",
  "**Current sensor read ~30 A at hover, most likely because the ADC pin was floating.** The reading tracked battery voltage instead of throttle, pointing to charge left over from the previous ADC channel. v2 adds a pulldown.",
  "**Motor 4 and the flash chip shared a DMA stream** in the v1 pin plan (moved before layout), and again in v2 (Betaflight gives the stream to the motor; flash reads run without DMA).",
  "**Sourcing:** the TDK ICM-42605 IMU went reel-only mid-design, so the board was reworked for a Bosch BMI270 (Betaflight caps its loop at 3.2 kHz). Having the IMU on its own LDO made the swap easier.",
  "**v1 → v2 (IRIS):** 80 × 80 mm → 55 × 55 mm (about 53% less area) on a 30.5 mm stack; 2 MB → 16 MB blackbox flash (85 s → about 11 min logs); 5 V buck inductor upgraded so the rail is sized for 3 A instead of ~1.5 A; adds barometer, GPS/compass, optical flow and camera ports.",
  "**v2 gyro missing on first power (Nov 20 to 21, 2026).** Flashing the v1 firmware (same gyro pins and driver) also found no gyro, which ruled out the v2 target; a whole-board hot plate reflow fixed it.",
  "**v2 USB dropouts were the USB-C connector, not firmware (Nov 23, 2026).** A Windows USB trace showed transaction errors and no STALLs; reworking J2 fixed it.",
  "**Hubsan H501A camera protocol (Nov 23 to 24, 2026).** Frames are `FF len payload XOR 55`. The camera app only handles types 0x80 and 0x91; in 0x80, payload byte 26 bit 0 toggles recording and bit 1 takes a photo. The V1.1.1 app needs the frame streamed (every 200 ms), not sent once.",
];

export function llmsFullTxt() {
  const out = [
    `# ${PERSON_NAME}: Electrical Engineering Portfolio (full text)`,
    "",
    `> ${SUMMARY}`,
    "",
    USAGE,
    "",
    `Source: ${abs("/")}. Last updated ${SITE_LAST_MODIFIED}. A shorter index is at ${abs("/llms.txt")}.`,
    "",
    "## About",
    "",
    `- Name: ${PERSON_NAME}`,
    `- Title: ${JOB_TITLE}`,
    `- Education: Electrical engineering student (senior), ${SCHOOL_NAME}`,
    "- Focus: PCB design, embedded systems, FPGA design, CMOS VLSI, power electronics",
    `- Knows about: ${KNOWS_ABOUT.join(", ")}`,
    "",
    "## Contact",
    "",
    ...CONTACT,
    "",
    "## Skills",
    "",
    ...skillCategories.map((c) => `- **${c.title}:** ${c.skills.join(", ")}`),
    "",
    "## Experience",
    "",
    ...experience.flatMap((e) => [
      `### ${e.role}, ${e.company}`,
      "",
      `${e.type} · ${period(e)}${e.location ? ` · ${e.location}` : ""}`,
      "",
      e.description,
      ...(e.highlights?.length ? ["", ...e.highlights.map((h) => `- ${h}`)] : []),
      "",
    ]),
    "## Projects",
    "",
    allProjects.map(projectSection).join("\n\n"),
    "",
    "## Flight controller build log",
    "",
    `URL: ${abs(BUILD_LOG_HREF)}. Status: ${buildStatus}. ${buildLog.length} entries, newest first.`,
    "",
    "### Key troubleshooting findings",
    "",
    ...KEY_FINDINGS.map((f) => `- ${f}`),
    "",
    ...buildLog.flatMap((e) => [
      `### ${e.dateLabel}: ${e.title}`,
      "",
      `Phase: ${e.phase} · Link: ${abs(BUILD_LOG_HREF)}#${e.slug}`,
      "",
      `*${e.standfirst}*`,
      "",
      e.blocks.map(blockToMarkdown).join("\n\n"),
      "",
    ]),
  ];
  return out.join("\n");
}
