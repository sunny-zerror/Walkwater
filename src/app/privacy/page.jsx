import PageHero from "@/components/common/PageHero";
import TextBlock from "@/components/page/TextBlock";
import { MailLink } from "@/components/page/ClosingLine";
import { createPageMetadata } from "@/lib/seo";

// Replace the text below with the approved wording, then remove noIndex for /privacy in src/config/site.js
const text = [
  <>We are updating this page. If you have a question about it in the meantime, write to us at <MailLink /></>,
];

const Page = () => (
  <>
    <PageHero title="Privacy Policy" img="/images/banners/legal.webp" alt="Ripples on a pale blue water surface" />
    <section className="py-section bg-[#ffffff]">
      <div className="container h-fit!">
        <TextBlock text={text} />
      </div>
    </section>
  </>
);

export default Page;

export const metadata = createPageMetadata("/privacy");
