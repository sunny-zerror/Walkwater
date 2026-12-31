import PageHero from "@/components/common/PageHero";
import TextBlock from "@/components/page/TextBlock";
import { MailLink } from "@/components/page/ClosingLine";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

const { candidateEmail, careersEmail } = siteConfig.contact;
const ezekia = "https://notactivelylooking.com/connect/WalkWater";

const blocks = [
  {
    heading: "Clients",
    text: [<>To know more about our work and to partner with us to help you find your next set of leaders, write to us at <MailLink /></>],
  },
  {
    heading: "Candidates",
    text: [
      <>Apart from advising our clients in acquiring the right talent, our key role is also to advise candidates on choosing the right careers. Our candidates are our true partners. If you are looking for your next career opportunity, you can write to us at <MailLink email={candidateEmail} /></>,
      <>You can also contact us via our trusted affiliate Ezekia. Ezekia is a service to help executives manage the way their profile is viewed by selected executive search firms. You can manage and update your profile yourself. If you are interested in submitting your resume through Ezekia, then please click <a href={ezekia} target="_blank" rel="noopener noreferrer" className="text-green underline decoration-1 underline-offset-4 transition-colors hover:text-blue break-words">{ezekia}</a></>,
    ],
  },
  {
    heading: "Join Us",
    text: [
      "We are looking for top talent who want to be part of the journey that will provide accelerated responsibilities and learning in a high-performance environment. If you believe that you have the right attributes for a career in global Executive Search, we would love to know more about you.",
      <>Write to us at <MailLink email={careersEmail} /></>,
    ],
  },
];

const ContactPage = () => (
  <>
    <PageHero
      title="Get In Touch"
      desc="Connect with WalkWater Talent Advisors to explore tailored leadership solutions and discover how we can support your organization’s growth."
      descClassName="max-w-[50rem]"
      img="/images/banners/contact-underwater.webp"
      alt="Sunlight and air bubbles in deep blue water"
      focus="100%"
    />
    <section className="py-section bg-[#ffffff]">
      <div className="container h-fit! space-y-9 md:space-y-10">
        {blocks.map((block) => (
          <TextBlock key={block.heading} heading={block.heading} text={block.text} large className="max-w-[54rem]" />
        ))}
      </div>
    </section>
  </>
);

export default ContactPage;

export const metadata = createPageMetadata("/contact");
