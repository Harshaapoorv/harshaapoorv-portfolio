import type { Spotlight } from "~/content/schema";
import { firstVideo, youtubeThumb } from "~/content";

export const kindLabel: Record<Spotlight["kind"], string> = {
  article: "ARTICLE",
  tv: "ON TV",
  "live-stream": "LIVE STREAM",
  event: "EVENT",
};

/** The image for a Spotlight card: its cover, else the first video's thumbnail. */
export function spotlightImage(item: Spotlight) {
  if (item.cover) return { src: item.cover.src, alt: item.cover.alt, fit: item.cover.fit };
  const v = firstVideo(item);
  return v ? { src: youtubeThumb(v.id), alt: "", fit: "cover" as const } : undefined;
}
