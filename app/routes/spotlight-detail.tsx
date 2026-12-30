import { data } from "react-router";
import type { Route } from "./+types/spotlight-detail";
import { CtaBubble, DetailHero, DetailLayout, PrevNextNav } from "~/components/sections";
import { Container, Panel, Reveal } from "~/components/ui";
import { getSpotlight, neighbours, site, spotlight } from "~/content";
import { formatDate } from "~/lib/date";
import { seo } from "~/lib/seo";
import { kindLabel, spotlightImage } from "~/lib/spotlight";

/** Runs at build time for every pre-rendered Spotlight page. */
export function loader({ params }: Route.LoaderArgs) {
  const item = getSpotlight(params.slug);
  if (!item) throw data("Not found", { status: 404 });
  return { slug: item.slug };
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const s = loaderData && getSpotlight(loaderData.slug);
  if (!s) return seo({ title: "Not found", path: "/spotlight" });
  const img = spotlightImage(s);
  return seo({
    title: s.title,
    description: s.seo?.description ?? s.summary,
    path: `/spotlight/${s.slug}`,
    image: img?.src.startsWith("/") ? img.src : undefined,
    type: "article",
  });
};

export default function SpotlightDetail({ loaderData }: Route.ComponentProps) {
  const s = getSpotlight(loaderData.slug)!;
  const { prev, next } = neighbours(spotlight, s);
  return (
    <article>
      <DetailHero
        back={{ label: "All of Spotlight", to: "/spotlight" }}
        chips={[s.source.toUpperCase(), formatDate(s.date).toUpperCase(), kindLabel[s.kind], s.tag]}
        title={s.title}
        intro={s.summary}
        links={s.links}
        stats={s.stats}
      />
      {s.highlights.length > 0 && (
        <Container className="pt-10">
          <Reveal>
            <Panel tone="yellow" shadow="lg" className="p-6 sm:p-8">
              <h2 className="font-comic text-3xl font-normal tracking-wide sm:text-4xl">HIGHLIGHTS</h2>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {s.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[17px] leading-snug">
                    <span aria-hidden="true">★</span>
                    {h}
                  </li>
                ))}
              </ul>
            </Panel>
          </Reveal>
        </Container>
      )}
      <DetailLayout sections={s.sections} role={s.relation} roleLabel="MY PART" stack={[]} />
      <PrevNextNav
        noun="STORY"
        prev={{ title: prev.title, to: `/spotlight/${prev.slug}` }}
        next={{ title: next.title, to: `/spotlight/${next.slug}` }}
      />
      <CtaBubble cta={site.cta} />
    </article>
  );
}
