import CardSlider from "@/components/common/CardSlider";
import CustomLink from "@/components/common/CustomLink";
import JsonLd from "@/components/common/JsonLd";
import SkeletonImage from "@/components/common/SkeletonImage";
import ArticleBody from "@/components/insights/ArticleBody";
import ArticleLayout, { SideCard } from "@/components/insights/ArticleLayout";
import CategoryChips from "@/components/insights/CategoryChips";
import InsightCard from "@/components/insights/InsightCard";
import { insightsData } from "@/data/insightsData";
import { formatDate, getInsight, getInsightText, latestInsights, neighbours, relatedInsights } from "@/lib/insights";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => insightsData.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { title, img, date } = getInsight(slug);
  const { description } = await getInsightText(slug);
  return createMetadata({ title, description, path: `/insights/${slug}`, image: img, type: "article", publishedTime: date });
}

const step = (insight) => insight && { href: `/insights/${insight.slug}`, title: insight.title };

const InsightPage = async ({ params }) => {
  const { slug } = await params;
  const insight = getInsight(slug);
  const { html, description } = await getInsightText(slug);
  const { previous, next } = neighbours(insight);
  const recent = latestInsights(5).filter((item) => item.slug !== slug).slice(0, 4);
  const path = `/insights/${slug}`;

  return (
    <>
      <JsonLd data={articleSchema({ ...insight, description, path })} />
      <JsonLd data={breadcrumbSchema([{ label: "Home", path: "/" }, { label: "Insights", path: "/insights" }, { label: insight.title, path }])} />

      <ArticleLayout
        crumbs={[{ label: "Insights", href: "/insights" }]}
        title={insight.title}
        meta={<time dateTime={insight.date}>{formatDate(insight.date)}</time>}
        path={path}
        img={insight.img}
        previous={step(previous)}
        next={step(next)}
        stepLabel={insight.section === "news" ? "News" : "Blog"}
        aside={
          <>
            <SideCard heading="Recent Posts">
              <ul className="space-y-4">
                {recent.map((item) => (
                  <li key={item.slug}>
                    <CustomLink href={`/insights/${item.slug}`} className="group flex items-center gap-4">
                      <span className="relative size-[3.75rem] shrink-0 rounded-lg overflow-hidden bg-placeholder">
                        <SkeletonImage src={item.img} alt="" fill sizes="90px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                      </span>
                      <span className="font-bold leading-snug line-clamp-2 underline-offset-4 transition-colors group-hover:text-blue group-hover:underline">{item.title}</span>
                    </CustomLink>
                  </li>
                ))}
              </ul>
            </SideCard>
            <SideCard heading="Categories">
              <CategoryChips active={insight.category} />
            </SideCard>
          </>
        }
        after={
          <>
            <h2 data-heading-effect className="section-title w-fit mx-auto text-center text-blue">Related Insights</h2>
            <CardSlider label="Related insights">
              {relatedInsights(insight).map((item) => <InsightCard key={item.slug} insight={item} />)}
            </CardSlider>
          </>
        }
      >
        <ArticleBody html={html} />
      </ArticleLayout>
    </>
  );
};

export default InsightPage;
