import PageHero from "@/components/common/PageHero";
import InsightsList from "@/components/insights/InsightsList";
import { insightsIn, sections } from "@/lib/insights";
import { createPageMetadata } from "@/lib/seo";

const InsightsPage = () => (
  <>
    <PageHero
      title="Latest Insights"
      desc="Gain valuable knowledge from industry experts to navigate challenges, seize opportunities, and build a stronger future."
      img="/images/banners/insights-dark-wave.webp"
      alt="Dark sea wave with light on its crest"
    />
    <div className="py-section bg-[#ffffff]">
      <div className="container h-fit! space-y-14 md:space-y-16">
        {sections.map((section) => (
          <InsightsList key={section.id} heading={section.heading} items={insightsIn("section", section.id)} />
        ))}
      </div>
    </div>
  </>
);

export default InsightsPage;

export const metadata = createPageMetadata("/insights");
