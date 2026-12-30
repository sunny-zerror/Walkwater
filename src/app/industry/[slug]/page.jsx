import PracticePage from "@/components/page/PracticePage";
import { industryPages } from "@/data/industryData";
import { createPageMetadata, getPageSeo } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => Object.keys(industryPages).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return createPageMetadata(`/industry/${slug}`);
}

const IndustryPage = async ({ params }) => {
  const { slug } = await params;
  return <PracticePage page={industryPages[slug]} img={getPageSeo(`/industry/${slug}`).img} />;
};

export default IndustryPage;
