import type { Article } from "~/content/schema";
import { formatDate } from "~/lib/date";
import { Label, Stamp } from "~/components/ui";

/** News article card. The whole card links out to the article in a new tab. */
export function ArticleCard({
  article,
  headingLevel = "h3",
}: {
  article: Article;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[18px] ink-border bg-paper shadow-comic lift">
      <div className="halftone flex items-center justify-between gap-3 border-b-[3px] border-ink px-5 py-4">
        <Stamp tone="white" size="sm" tilt={-2}>
          {article.tag}
        </Stamp>
        <span className="rounded-lg border-2 border-ink bg-pop px-2.5 py-1 font-mono text-xs font-bold">
          {article.source.toUpperCase()}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Label tone="subtle">
          <time dateTime={article.date}>{formatDate(article.date).toUpperCase()}</time>
        </Label>
        <Heading className="text-xl leading-snug sm:text-2xl">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {article.title}
            <span className="sr-only"> (opens {article.source} in a new tab)</span>
          </a>
        </Heading>
        <p className="text-[15px] leading-relaxed text-body">{article.summary}</p>
        <p className="mt-auto pt-2 font-medium">
          <span aria-hidden="true" className="mr-1.5 text-action">
            ★
          </span>
          {article.relation}
        </p>
        <span aria-hidden="true" className="font-bold text-action">
          Read on {article.source} ↗
        </span>
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[15px] group-has-[a:focus-visible]:outline-3 group-has-[a:focus-visible]:outline-offset-4 group-has-[a:focus-visible]:outline-action"
      />
    </article>
  );
}
