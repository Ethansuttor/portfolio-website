import { articleCard, OG_SIZE, publicImage } from "@/lib/og";

/** Social card for the build log. Without this file the page had no og:image,
 *  because its own openGraph block replaces the one inherited from the root. */

export const alt = "STM32F405 flight controller PCB build log by Ethan Suttor";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return articleCard({
    tag: "Build log · STM32F405 flight controller",
    title: "Flight Controller PCB Build Log",
    chips: [
      { category: "MCU", label: "STM32F405" },
      { category: "POWER", label: "TPS5450" },
      { category: "IMU", label: "BMI270" },
      { category: "FIRMWARE", label: "Betaflight" },
    ],
    photo: await publicImage("/assets/drone-airframe-assembled.jpg"),
  });
}
