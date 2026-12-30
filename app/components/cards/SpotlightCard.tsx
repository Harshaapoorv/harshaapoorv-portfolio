import { Link } from "react-router";
import type { Spotlight } from "~/content/schema";
import { cn } from "~/lib/cn";
import { formatDate } from "~/lib/date";
import { kindLabel, spotlightImage } from "~/lib/spotlight";
import { Label, Stamp } from "~/components/ui";

/** Spotlight card (article, TV appearance, live stream or event). The whole card opens its page. */
export function SpotlightCard({
  item,
  headingLevel = "h3",
}: {
  item: Spotlight;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const img = spotlightImage(item);
  const hasVideo = item.sections.some((s) => s.type === "video");
  return (
    <article className="group relative flex h-full flex-col rounded-[18px] ink-border bg-paper shadow-comic lift">
      <div className="relative aspect-[16/9] overflow-hidden rounded-t-[15px] border-b-[3px] border-ink">
        {img ? (
          <img
            src={img.src}
            alt=""
            loading="lazy"
            decoding="async"
            className={cn(
              "absolute inset-0 size-full transition-transform duration-300 group-hover:scale-[1.03]",
              img.fit === "contain" ? "bg-paper object-contain p-3" : "object-cover",
            )}
          />
        ) : (
          <div className="halftone absolute inset-0" />
        )}
        <Stamp tone="white" size="sm" tilt={-3} className="absolute top-3 left-3">
          {item.tag}
        </Stamp>
        <span className="absolute top-3 right-3 rounded-lg border-2 border-ink bg-pop px-2.5 py-1 font-mono text-xs font-bold">
          {kindLabel[item.kind]}
        </span>
        {hasVideo && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-3 flex size-11 items-center justify-center rounded-full ink-border bg-pop text-lg"
          >
            ▶
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Label tone="subtle">
          {item.source.toUpperCase()} ·{" "}
          <time dateTime={item.date}>{formatDate(item.date).toUpperCase()}</time>
        </Label>
        <Heading className="text-xl leading-snug sm:text-2xl">
          <Link
            to={`/spotlight/${item.slug}`}
            prefetch="intent"
            className="no-underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {item.title}
          </Link>
        </Heading>
        <p className="text-[15px] leading-relaxed text-body">{item.summary}</p>
        <p className="mt-auto pt-2 font-medium">
          <span aria-hidden="true" className="mr-1.5 text-action">
            ★
          </span>
          {item.relation}
        </p>
        <span aria-hidden="true" className="font-bold text-action">
          Read more →
        </span>
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[15px] group-has-[a:focus-visible]:outline-3 group-has-[a:focus-visible]:outline-offset-4 group-has-[a:focus-visible]:outline-action"
      />
    </article>
  );
}
