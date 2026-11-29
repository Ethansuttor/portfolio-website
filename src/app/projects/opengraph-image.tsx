import { articleCard, OG_SIZE, publicImage } from "@/lib/og";

/** Social card for the projects index: the flight controller board beside a
 *  one-line summary of what's in the portfolio. */

export const alt = "PCB design, embedded systems and FPGA projects by Ethan Suttor";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return articleCard({
    tag: "Electrical engineering portfolio",
    title: "PCB Design, Embedded Systems & FPGA Projects",
    chips: [
      { category: "PCB", label: "KiCad" },
      { category: "MCU", label: "STM32F405" },
      { category: "FPGA", label: "VHDL" },
      { category: "IC", label: "CMOS VLSI" },
    ],
    photo: await publicImage("/assets/drone-pcb-assembled.jpeg"),
  });
}
