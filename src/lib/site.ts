/** Site-wide constants. Kept in one place so links can't drift between components. */

export const RESUME_HREF = "/ethan-suttor-resume.pdf";

/** The flight controller build log. Lives here rather than in buildLog.ts so
 *  client components (the header) can link to it without bundling the log. */
export const BUILD_LOG_HREF = "/blog/drone-flight-controller";

export const SITE_URL = "https://ethansuttor.com";

export const GITHUB_URL = "https://github.com/Ethansuttor";
export const LINKEDIN_URL = "https://linkedin.com/in/ethan-suttor";
export const INSTAGRAM_URL = "https://instagram.com/ethansuttor";

/** Shown on the site and in structured data. */
export const EMAIL = "ethan.suttor@louisville.edu";

/** Where the contact form delivers. Never rendered — EMAIL is the public one. */
export const CONTACT_INBOX = "ethan.suttor@gmail.com";

/** Link text for LINKEDIN_URL, derived so the two can't disagree. */
export const LINKEDIN_LABEL = LINKEDIN_URL.replace(/^https?:\/\//, "");

/** Name used for og:site_name and the WebSite schema. */
export const SITE_NAME = "Ethan Suttor | Electrical Engineering Portfolio";

export const PERSON_NAME = "Ethan Suttor";
export const JOB_TITLE = "Electrical Engineering Student & Hardware Engineer";
export const SCHOOL_NAME = "University of Louisville, J.B. Speed School of Engineering";
export const SCHOOL_URL = "https://louisville.edu/speed";

/** Every public profile that belongs to Ethan. Used for schema.org `sameAs`. */
export const SAME_AS = [GITHUB_URL, LINKEDIN_URL, INSTAGRAM_URL];

/** Topics for the Person schema and llms.txt. */
export const KNOWS_ABOUT = [
  "Electrical Engineering",
  "PCB Design",
  "KiCad",
  "Altium",
  "Embedded Systems",
  "STM32",
  "C",
  "C++",
  "FPGA",
  "VHDL",
  "CMOS VLSI",
  "Power Electronics",
  "Betaflight",
];
