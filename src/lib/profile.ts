/** Work history and skills. Shared by the home page sections, llms.txt and llms-full.txt. */

export type TimelineEntry = {
  /** Start date. Omit for an ongoing role with no fixed start; it then reads "Current". */
  period?: string;
  periodEnd?: string;
  active: boolean;
  type: "Internship" | "Work" | "Leadership" | "Team";
  role: string;
  company: string;
  location?: string;
  description: string;
  highlights?: string[];
};

export const experience: TimelineEntry[] = [
  {
    period: "May 2026",
    active: true,
    type: "Work",
    role: "Engineering co-op, now project engineer (part-time)",
    company: "Gaylor Electric",
    location: "Sellersburg, IN",
    description:
      "I started as an engineering co-op on active electrical construction jobs and stayed on part-time as a project engineer. Most of the work is proposal budgets, material procurement and jobsite safety tracking.",
    highlights: [
      "Built a safety and performance token program that tracks and rewards jobsite safety across 2 active projects",
      "Built Microsoft Copilot Studio tools to automate external supplier document workflows",
    ],
  },
  {
    active: true,
    type: "Team",
    role: "Avionics team member",
    company: "River City Rocketry",
    location: "University of Louisville",
    description:
      "UofL's competition rocketry team. I work on the electrical avionics for the team's main competition rocket, which flies at an annual collegiate launch competition.",
    highlights: [
      "Level 1 High Power Rocketry certified: built, flew and recovered my own high power rocket, which qualifies me to fly H and I class motors",
    ],
  },
  {
    active: true,
    type: "Leadership",
    role: "Director of Digital Information",
    company: "Student Government Association",
    location: "University of Louisville",
    description: "I look after SGA's digital information.",
  },
  {
    period: "Jan 2026",
    periodEnd: "May 2026",
    active: false,
    type: "Work",
    role: "Student worker, electronics workstation",
    company: "Speed Center for Innovation",
    location: "University of Louisville",
    description:
      "I ran the electronics bench and worked with students to debug their PCB and embedded projects: soldering, circuit troubleshooting and using the test equipment. I also helped project teams pick parts and track down faults in their designs.",
  },
  {
    period: "Feb 2025",
    periodEnd: "Aug 2026",
    active: false,
    type: "Leadership",
    role: "Executive officer",
    company: "IEEE Student Chapter",
    location: "University of Louisville",
    description:
      "Ran the chapter's PCB assembly lab for a group of 15+ students, organized hardware design workshops, and held everyone's soldering to IPC standards.",
    highlights: ["Hardware lead for SoutheastCon 2026"],
  },
  {
    period: "Jan 2025",
    active: true,
    type: "Leadership",
    role: "Peer mentor",
    company: "Engineering Living-Learning Community",
    location: "University of Louisville",
    description:
      "Mentor to 40 first-year engineering students in the residential program. I also run two engagement events each semester.",
  },
  {
    period: "Aug 2022",
    periodEnd: "May 2023",
    active: false,
    type: "Internship",
    role: "Industrial engineering intern",
    company: "Nifco Americas",
    location: "Shelbyville, KY",
    description:
      "My first engineering job, at a Tier 1 automotive supplier. I learned the design process from the engineers there.",
    highlights: [
      "Modeled parts in SolidWorks for machine conversions and conveyor upgrades",
      "Kept the hardware engineering database current across several plants",
      "Updated specs and drawings for global suppliers",
      "Saw injection molding and 5S lean practices up close",
    ],
  },
];

/** One list for the site and the resume: keep this in step with the SKILLS
 *  section of resume/ethan-suttor-resume.tex (built to public/ethan-suttor-resume.pdf). */
export const skillCategories = [
  {
    title: "PCB design",
    skills: [
      "KiCad schematic capture",
      "4 layer PCB layout",
      "Custom footprints",
      "ERC and DRC",
      "Design for hand assembly",
    ]
  },
  {
    title: "Power",
    skills: [
      "Power tree design",
      "DC-DC buck converter (TPS5450)",
      "LDO regulators",
    ]
  },
  {
    title: "Bench",
    skills: [
      "Oscilloscope",
      "Multimeter",
      "Bench supply",
      "SMD soldering",
      "Hot plate reflow",
      "Staged board bring-up and debug",
    ]
  },
  {
    title: "Embedded hardware",
    skills: [
      "C (bare metal)",
      "STM32F4 (ARM Cortex-M4)",
      "AVR (ATmega328PB)",
      "ESP32",
      "Arduino",
      "Betaflight target configuration",
      "SPI / I2C / UART",
      "SWD",
      "DMA",
      "Timers and PWM",
    ]
  },
  {
    title: "Digital and IC design",
    skills: [
      "VHDL",
      "Vivado",
      "Basys3 FPGA",
      "Tanner EDA (L-Edit, S-Edit, T-Spice)",
      "DRC and LVS",
    ]
  },
  {
    title: "Mechanical",
    skills: [
      "SolidWorks (NOCTI CAD certified)",
      "3D printing",
    ]
  }
];
