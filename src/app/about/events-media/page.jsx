import PageHero from "@/components/common/PageHero";
import TextBlock from "@/components/page/TextBlock";
import Photo from "@/components/page/Photo";
import { createPageMetadata } from "@/lib/seo";

const photo = (name, alt) => ({ src: `/images/about/events/${name}.webp`, alt });

const events = [
  {
    heading: "Breakfast Session – From Soonicorn to Unicorn to IPO: Talent Perspective and Challenges",
    text: [
      "As part of the ongoing – WalkWater Leadership Series, WalkWater Talent Advisors hosted an interactive breakfast session on October 8, 2024, in Bangalore. The session was attended by a select group of Founder CEOs, HR and Talent leaders, and VCs from the start-up community. The highlight of the session was the presentation – “From Soonicorn to Unicorn to IPO: Talent Perspective and Challenges – The Freshworks Story.”",
      "Our thanks to Ms. Suman Gopalan, former Chief HR Officer of Freshworks for sharing her experience and wisdom and her role in charting the Freshworks journey. Suman is a leader who played a pivotal role in the emergence of Freshworks as a notable success in the SAAS industry, globally.",
      "About WalkWater Talent: One of India’s premier Executive Search firms. With over a 1000 leadership searches completed with more than 500 clients, our work has involved partnering with organizations at various stages of their journey and finding leadership talent. Start-ups are a key focus area. We have closely collaborated with many notable start-ups as they transitioned from dreams to unicorns, with talent playing a vital role in each of these success stories.",
    ],
    photos: [
      photo("soonicorn-to-ipo-1", "WalkWater team with the guest speaker at the Soonicorn to IPO breakfast session"),
      photo("soonicorn-to-ipo-2", "Speaker addressing founders and HR leaders at round tables"),
      photo("soonicorn-to-ipo-3", "Audience listening to the speaker in the conference hall"),
      photo("soonicorn-to-ipo-4", "Full room of guests during the breakfast session"),
      photo("soonicorn-to-ipo-5", "Speaker in front of a slide on building a global $1 billion revenue product company"),
      photo("soonicorn-to-ipo-6", "Host speaking at the podium at Hilton Bangalore"),
    ],
  },
  {
    heading: "Breakfast Session – Talent & Culture: 2 imperatives for GCCs",
    text: [
      "As part of this ongoing initiative, WalkWater held a Breakfast Session on “Talent & Culture: 2 imperatives for GCCs” with our keynote speaker Mr. Gaurav Ahluwalia, Partner-People Consulting Practice, EY. This event was held on 25th July 2024, at Hilton Bangalore Embassy Golf Links, Bangalore.",
      "As the GCCs ecosystem grows within India, we need to continuously develop our understanding of different strategies to attract, develop, and retain top talent, as well as ways to cultivate a positive and inclusive culture that will drive the capability scale up and overall growth.",
      "In the Breakfast Session, our key speaker, Mr. Gaurav Ahluwalia delved into the key principles and best practices that are shaping the GCCs in India. He took us through his learnings and experiences into unlocking the full potential of talent and culture in GCCs.",
    ],
    photos: [
      photo("gcc-talent-culture-1", "Guests facing the screen at the GCC talent and culture session"),
      photo("gcc-talent-culture-2", "Keynote speaker talking with the audience"),
      photo("gcc-talent-culture-3", "Keynote speaker in front of the presentation screen"),
      photo("gcc-talent-culture-4", "Audience of GCC leaders at the breakfast session"),
      photo("gcc-talent-culture-6", "Speaker answering questions from the audience"),
      photo("gcc-talent-culture-5", "Group photo of the WalkWater team and guests"),
    ],
  },
];

const EventsPage = () => (
  <>
    <PageHero
      title="Leadership Events"
      desc="Curated dialogues and strategic gatherings for the modern executive. Shaping the future of leadership through 15 years of expert insights."
      img="/images/banners/events-silhouettes.webp"
      alt="Business people talking in groups in front of a large window at sunset"
    />
    <section className="py-section bg-[#ffffff]">
      <div className="container h-fit! space-y-section">
        {events.map((event) => (
          <article key={event.heading} className="space-y-8 md:space-y-12">
            <TextBlock heading={event.heading} text={event.text} className="max-w-[60rem]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-grid">
              {event.photos.map((item) => (
                <Photo key={item.src} {...item} sizes="(min-width: 768px) 31vw, 92vw" className="aspect-316/305" />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  </>
);

export default EventsPage;

export const metadata = createPageMetadata("/about/events-media");
