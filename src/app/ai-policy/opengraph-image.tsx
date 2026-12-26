import { articleCard, OG_SIZE, publicImage } from "@/lib/og";

/** Social card for the AI policy page. */

export const alt = "AI policy for ethansuttor.com: no AI training on this site's content";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return articleCard({
    tag: "AI policy",
    title: "Nothing here may be used to train AI models",
    chips: [
      { category: "TRAINING", label: "Not allowed" },
      { category: "SEARCH", label: "Fine" },
    ],
    photo: await publicImage("/assets/hero-board.jpg"),
  });
}
