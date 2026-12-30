import type { Route } from "./+types/articles";
import { ArticleCard } from "~/components/cards";
import { CtaBubble, PageHeader } from "~/components/sections";
import { Container, Reveal } from "~/components/ui";
import { articles, site } from "~/content";
import { seo } from "~/lib/seo";

export const meta: Route.MetaFunction = () =>
  seo({ title: "Articles", description: site.pages.articles.intro, path: "/articles" });

export default function ArticlesIndex() {
  const copy = site.pages.articles;
  return (
    <>
      <PageHeader label={copy.label} title={copy.heading} intro={copy.intro} />
      <Container className="pt-6">
        <ul className="grid gap-7 md:grid-cols-2">
          {articles.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={(i % 2) * 80}>
              <ArticleCard article={a} headingLevel="h2" />
            </Reveal>
          ))}
        </ul>
      </Container>
      <CtaBubble cta={site.cta} />
    </>
  );
}
