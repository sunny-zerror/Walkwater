import { RiMailLine } from "@remixicon/react";
import PageHero from "@/components/common/PageHero";
import SkeletonImage from "@/components/common/SkeletonImage";
import TextBlock from "@/components/page/TextBlock";
import Photo from "@/components/page/Photo";
import { MailLink } from "@/components/page/ClosingLine";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

const { careersEmail } = siteConfig.contact;

const photo = (name, alt) => ({ src: `/images/about/careers/${name}.webp`, alt });

// square: the photo is a square collage; otherwise it is shown wide
const moments = [
  {
    heading: "Independence Day 2026",
    text: ["Our teams across Mumbai and Bengaluru came together to celebrate the nation’s 80th year of Independence. Dressed in the tricolours, the festivities included a team potluck with everyone bringing in dishes that showcase the diversity of flavour in our country."],
    photos: [
      photo("independence-day-2026-1", "Mumbai team at the Independence Day potluck table"),
      photo("independence-day-2026-2", "Bengaluru team at the office decorated for Independence Day"),
    ],
  },
  {
    heading: "Annual Conference 2026",
    text: ["Celebrating 15 years of WalkWater Talent Advisors with our team in Sri Lanka from 9th to 12th April 2026."],
    photos: [
      photo("annual-conference-2026-1", "WalkWater team group photo at the annual conference in Sri Lanka"),
      photo("annual-conference-2026-2", "WalkWater team on an outing during the 2026 annual conference"),
    ],
  },
  {
    heading: "Onam at WalkWater",
    text: ["Our Onam celebrations at the office were a wonderful opportunity to embrace and share the rich cultural heritage of Kerala, fostering a sense of camaraderie and creating lasting memories."],
    square: true,
    photos: [
      photo("onam-1", "Onam flower carpet and team members in traditional dress"),
      photo("onam-2", "WalkWater team celebrating Onam at the office"),
    ],
    after: [
      "The festivities began with a beautiful Pookalam. This vibrant display not only added a touch of tradition but also set the tone for the day’s celebrations.",
      "Our lunch was a highlight, featuring an authentic Onam Sadhya. The banquet, served on banana leaves, included a delicious array of vegetarian dishes. Sharing this traditional meal was a delightful way for everyone to bond over the rich flavors and cultural significance of the feast.",
    ],
  },
  {
    heading: "Annual Conference – 2024",
    text: ["To celebrate our 13-year success story our team met @ The Clarks Exotica Resort & Spa in Bangalore for our Annual Conference held on the 4th of April – 6th of April 2024."],
    square: true,
    photos: [
      photo("annual-conference-2024-1", "Collage of sessions at the 2024 annual conference in Bangalore"),
      photo("annual-conference-2024-2", "Collage of team activities at the 2024 annual conference"),
    ],
    after: [
      "We saw up close, the belief of our clients, the trust of our candidate community and most importantly the focus, purpose and passion of our team. The 3 day conference was filled with great insights, learning & take away’s from the L&D sessions, trainings, team engaging, bonding and catch up’s. The sessions conducted during the 3-day course were useful, thought provoking, yet fun. It gave us time to reflect and grow in many aspects of personal and professional life. We were also privileged to host some of our key clients, candidates and industry partners as speakers – their insights will help us in making our processes and approach that much stronger.",
      "Here’s to another great year that went by, and to more such times ahead!",
    ],
  },
  {
    heading: "Diwali at WalkWater",
    text: ["Diverse as the colors of rangoli, Diwali celebrations echoed across WalkWater locations as families joined us in festivities – diyas, sweets, and lots of laughter! Spreading light and joy as we sparkled into the festival of Diwali!"],
    square: true,
    photos: [
      photo("diwali-1", "Diwali rangoli and team photos at the WalkWater office"),
      photo("diwali-2", "WalkWater teams and families celebrating Diwali"),
    ],
  },
  {
    heading: "Annual Conference – 2022",
    text: [
      "Our team met in Goa for our H1 Conference held on the 14th of October 2022.",
      "We engaged ourselves in classic activities that were fun and at the same time, great for team bonding.",
    ],
    square: true,
    photos: [
      photo("annual-conference-2022-1", "Collage of the WalkWater team at the 2022 conference in Goa"),
      photo("annual-conference-2022-2", "Collage of team bonding activities in Goa"),
    ],
    after: [
      "After our best ever half year performance, which saw many records broken, the WalkWater Talent team got together for two days of learning, team bonding, some work review and loads of fun.",
      "It was a time to renew our belief in WalkWater values – Passion, Commitment, Inspirational, Innovative, Forward Looking and Integrity; and reaffirm our goal of being a world class company in every small thing we do.",
      "This has been a journey of a series of small, well thought out steps leading to building an institution that truly impacts client talent needs and builds careers for senior professionals. The firm has now clearly emerged as a credible, expertise driven alternative to global Executive search firms. And we are only eleven years old!",
      "Kudos to the amazing team at WalkWater Talent Advisors, who inspire us every day with their laser focus on client delight and continuous learning and getting better.",
      "Never been more excited about the future and congrats to the entire team. Here’s to more such times ahead!",
    ],
  },
];

const CareersPage = () => (
  <>
    <PageHero
      title="Shape the Future of Leadership"
      desc="Join an elite team of talent advisors dedicated to the world’s most visionary organizations. We bridge the gap between human potential and corporate ambition."
      descClassName="max-w-[54rem]"
      img="/images/banners/careers.webp"
      alt="Blue sea water with white foam seen from above"
    />

    <section className="py-section bg-[#ffffff]">
      <div className="container h-fit! space-y-stack">
        <div className="max-w-[60rem] mx-auto text-center">
          <h2 data-heading-effect className="section-title w-fit mx-auto text-blue">Work@WalkWater</h2>
          <div className="mt-5 space-y-3 [&>p]:leading-normal">
            <p data-para-effect className="section-desc">WalkWater brings a refreshing approach to Executive Search and Talent Advisory, driven by experienced minds. We strive to provide a seamless ‘walk on water’ experience and our team takes pride in going the extra mile to delight our clients. PASSION is one of the core values of our company. We are always on the lookout for new ‘miracle workers’ to join our team.</p>
            <p data-para-effect className="section-desc">The WalkWater team has a great attitude to work and life, and commitment to excel and solve client problems with high levels of integrity. The firm provides a great work environment, encourages a healthy work-life balance for our people, has flexible working hours, hybrid work model and a flexible leave policy. We treat our employees with respect and as partners where everyone has a voice and is considered integral to our success.</p>
            <p data-para-effect className="section-desc">We are looking for top talent who want to be part of the journey that will provide accelerated responsibilities and learning in a high-performance environment. If you believe that you have the right attributes, we would love to know more about you.</p>
            <p data-para-effect className="section-desc">Write to us at <MailLink email={careersEmail} /></p>
          </div>
        </div>

        <div data-card className="relative isolate overflow-hidden rounded-3xl bg-navy text-[#ffffff] text-center center flex-col min-h-[19rem] px-5 py-12">
          <div data-card-media className="absolute inset-0 -z-20">
            <SkeletonImage src="/images/banners/write-to-us.webp" alt="Recruiter in a suit holding a pen over a document" fill sizes="94vw" className="object-cover object-[50%_30%]" />
          </div>
          <div className="absolute inset-0 -z-10 bg-navy/60" />
          <h2 className="page-title">Write to us at WalkWater</h2>
          <p className="page-text mt-4 max-w-[36rem]">If you possess a track record of excellence in executive search or advisory, we would love to hear from you for future leadership roles.</p>
          <a href={`mailto:${careersEmail}`} className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-green bg-green px-5 py-3 text-base font-bold transition-colors duration-300 hover:bg-[#ffffff] hover:border-[#ffffff] hover:text-blue">
            <RiMailLine size={20} aria-hidden="true" /> {careersEmail}
          </a>
        </div>
      </div>
    </section>

    <section className="pb-section bg-[#ffffff]">
      <div className="container h-fit!">
        <h2 data-heading-effect className="section-title w-fit mx-auto text-center text-blue">Life at WalkWater</h2>
        <div className="mt-8 md:mt-10 space-y-14 md:space-y-20">
          {moments.map((moment) => (
            <article key={moment.heading} className="space-y-6 md:space-y-10">
              <TextBlock heading={moment.heading} text={moment.text} className="max-w-[60rem]" level={3} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-grid">
                {moment.photos.map((item) => (
                  <Photo key={item.src} {...item} sizes="(min-width: 768px) 46vw, 92vw" className={moment.square ? "aspect-square md:aspect-630/600" : "aspect-482/305"} />
                ))}
              </div>
              {moment.after && <TextBlock text={moment.after} className="max-w-[60rem]" />}
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default CareersPage;

export const metadata = createPageMetadata("/about/careers");
