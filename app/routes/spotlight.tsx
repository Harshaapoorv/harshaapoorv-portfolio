import type { Route } from "./+types/spotlight";
import { SpotlightCard } from "~/components/cards";
import { CtaBubble, PageHeader } from "~/components/sections";
import { Container, Reveal } from "~/components/ui";
import { site, spotlight } from "~/content";
import { seo } from "~/lib/seo";

export const meta: Route.MetaFunction = () =>
  seo({ title: "Spotlight", description: site.pages.spotlight.intro, path: "/spotlight" });

export default function SpotlightIndex() {
  const copy = site.pages.spotlight;
  return (
    <>
      <PageHeader label={copy.label} title={copy.heading} intro={copy.intro} />
      <Container className="pt-6">
        <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {spotlight.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 80}>
              <SpotlightCard item={s} headingLevel="h2" />
            </Reveal>
          ))}
        </ul>
      </Container>
      <CtaBubble cta={site.cta} />
    </>
  );
}
