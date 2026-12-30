import PageHero from "@/components/common/PageHero";
import Intro from "@/components/company/Intro";
import SearchProcess from "@/components/company/SearchProcess";
import Team from "@/components/company/Team";
import Values from "@/components/company/Values";
import BrandEssence from "@/components/company/BrandEssence";
import { createPageMetadata } from "@/lib/seo";

const CompanyPage = () => (
  <>
    <PageHero
      title="Our Company"
      desc="Providing specialized, high-quality, and research-driven executive search and talent advisory services for the global market."
      img="/images/about/company/hero.jpg"
      alt="Moon rising over calm water at night"
    />
    <Intro />
    <SearchProcess />
    <Team />
    <Values />
    <BrandEssence />
  </>
);

export default CompanyPage;

export const metadata = createPageMetadata("/about/company");
