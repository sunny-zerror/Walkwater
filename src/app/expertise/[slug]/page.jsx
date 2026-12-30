import PracticePage from "@/components/page/PracticePage";
import { expertisePages } from "@/data/expertiseData";
import { createPageMetadata, getPageSeo } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => Object.keys(expertisePages).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return createPageMetadata(`/expertise/${slug}`);
}

const ExpertisePage = async ({ params }) => {
  const { slug } = await params;
  return <PracticePage page={expertisePages[slug]} img={getPageSeo(`/expertise/${slug}`).img} />;
};

export default ExpertisePage;
