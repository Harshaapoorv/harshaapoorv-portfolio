import type { Image } from "~/content/schema";
import { cn } from "~/lib/cn";
import { Reveal } from "~/components/ui";

/**
 * Image grid.
 * - All phone screenshots: a narrow multi-column grid.
 * - All wide images: two columns.
 * - A mix (event photos next to app screenshots): a masonry layout that keeps every image's shape.
 */
export function Gallery({ images }: { images: Image[] }) {
  const phone = images.every((i) => i.shape === "phone");
  const mixed = !phone && images.some((i) => i.shape === "phone");

  const figure = (img: Image, i: number, cls: string) => (
    <Reveal
      key={img.src}
      as="figure"
      delay={(i % 6) * 60}
      className={cn("m-0", mixed && "mb-5 break-inside-avoid")}
    >
      <div
        className={cn(
          "overflow-hidden ink-border bg-paper shadow-comic",
          img.shape === "phone" ? "rounded-[22px]" : "rounded-[18px]",
        )}
      >
        <img
          src={img.src}
          alt={img.alt}
          loading="lazy"
          decoding="async"
          className={cn("block w-full", cls)}
        />
      </div>
      {img.caption && (
        <figcaption className="mt-2.5 font-mono text-xs font-bold tracking-wide uppercase">
          {img.caption}
        </figcaption>
      )}
    </Reveal>
  );

  if (mixed) {
    return (
      <div className="columns-2 gap-5 md:columns-3">{images.map((img, i) => figure(img, i, "h-auto"))}</div>
    );
  }
  return (
    <div
      className={cn(
        "grid gap-5",
        phone
          ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          : images.length === 1
            ? "grid-cols-1"
            : "grid-cols-1 md:grid-cols-2",
      )}
    >
      {images.map((img, i) =>
        figure(
          img,
          i,
          phone
            ? "aspect-[9/20] object-cover object-top"
            : images.length === 1
              ? "h-auto"
              : "aspect-[3/2] object-contain bg-paper",
        ),
      )}
    </div>
  );
}
