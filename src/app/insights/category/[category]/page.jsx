import PageHero from "@/components/common/PageHero";
import CategoryChips from "@/components/insights/CategoryChips";
import InsightsList from "@/components/insights/InsightsList";
import { categories, insightsIn } from "@/lib/insights";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => categories.map(({ slug }) => ({ category: slug }));

const labelOf = (slug) => categories.find((item) => item.slug === slug).label;

export async function generateMetadata({ params }) {
  const { category } = await params;
  const label = labelOf(category);
  return createMetadata({
    title: `${label} Insights`,
    description: `Articles, talent reports and news filed under ${label} from the WalkWater Talent Advisors team.`,
    path: `/insights/category/${category}`,
    image: "/images/banners/insights-dark-wave.webp",
  });
}

const CategoryPage = async ({ params }) => {
  const { category } = await params;

  return (
    <>
      <PageHero title={labelOf(category)} img="/images/banners/insights-dark-wave.webp" alt="Dark sea wave with light on its crest" />
      <div className="py-section bg-[#ffffff]">
        <div className="container h-fit! space-y-stack">
          <CategoryChips active={category} className="justify-center" />
          <InsightsList items={insightsIn("category", category)} first={9} />
        </div>
      </div>
    </>
  );
};

export default CategoryPage;
