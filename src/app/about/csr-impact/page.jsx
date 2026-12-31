import PageHero from "@/components/common/PageHero";
import TextBlock from "@/components/page/TextBlock";
import { PhotoRow } from "@/components/page/Photo";
import { createPageMetadata } from "@/lib/seo";

const photo = (name, alt) => ({ src: `/images/about/csr/${name}.webp`, alt });

const siteLink = (label) => (
  <a href={`https://${label}`} target="_blank" rel="noopener noreferrer" className="text-green underline decoration-1 underline-offset-4 transition-colors hover:text-blue">{label}</a>
);

const initiatives = [
  {
    heading: "WalkWater Team visits Samarthanam Trust for Disabled",
    text: [
      "To mark the 15th anniversary of our founding, our team spent the day with Samarthanam – a pan-India NGO started in 1997 supporting Persons with Disabilities and underprivileged communities through education, livelihood, and inclusion programs.",
      "Our teams across NCR, Mumbai and Bengaluru simultaneously hosted training sessions on topics such as Stress Management, Resume Building, Mock Interviews, Budgeting, Effective Communication and other relevant topics. Each team member also spent 1 on 1 quality time with the students at Samarthanam to understand their goals and helped them develop skills to achieve them.",
      "What we hoped would be a meaningful interaction for the people we worked with, ended up being a humbling experience for us as we got to experience the true meaning of diversity. The students at Samarthanam gave us an inspiring insight into the willpower and strength that they put in to turn limitations into superpowers.",
    ],
    photos: [
      photo("samarthanam-1", "WalkWater team member leading a training session in a Samarthanam classroom"),
      photo("samarthanam-3", "Two WalkWater presenters talking with students at Samarthanam"),
      photo("samarthanam-2", "WalkWater team member working one to one with a student at Samarthanam"),
      photo("samarthanam-4", "Group photos of the WalkWater team with Samarthanam students"),
    ],
  },
  {
    heading: "WalkWater Team Explores Collaboration with EnAble India for Diverseability Initiative",
    text: [
      "The WalkWater Team recently visited EnAble India to explore potential collaborations for our project, Diverseability. This initiative focuses on promoting inclusion and accessibility for individuals with disabilities in the workplace. During the visit, we gained insights into EnAble India’s efforts in providing training and employment opportunities for people with disabilities. We also discussed how we can collaborate to create a more inclusive environment, leveraging their expertise to support our mission of fostering diversity and equal opportunities. WalkWater Talent Advisors assessed EnAble India’s impact and explored how their work aligns with our goal of enhancing inclusive workforce practices across industries.",
    ],
    photos: [
      photo("enable-india-1", "WalkWater team with the EnAble India team at their office"),
      photo("enable-india-2", "Wall at EnAble India reading “A life of dignity for persons with disability”"),
      photo("enable-india-3", "Poster of the 21 disabilities recognised by the Government of India"),
      photo("enable-india-4", "Poster showing the EnAble India values"),
    ],
  },
  {
    heading: "Plantation on World Environment Day",
    text: [
      "World Environment Day (WED), also known as Eco Day or Environment Day, is observed every year on June 5th, aiming to raise awareness and promote action for the preservation of our environment.",
      <>WalkWater Team every year actively participates in the plantation event conducted by SayTrees Environmental Trust ({siteLink("www.saytrees.org")}) and thereby contributed our bit in conserving our greenery.</>,
    ],
    photos: [
      photo("environment-day-1", "WalkWater volunteer planting a sapling on World Environment Day"),
      photo("environment-day-2", "Two WalkWater volunteers beside newly planted saplings"),
      photo("environment-day-3", "Volunteer pressing soil around a young tree"),
      photo("environment-day-4", "Volunteers planting saplings in a row"),
      photo("environment-day-5", "Field prepared for the World Environment Day plantation"),
      photo("environment-day-6", "WalkWater team group photo at the plantation site"),
    ],
  },
  {
    heading: "A Visit to an Orphanage on 20th of December, 2023",
    text: [
      "In this season of joy and celebration, one of the most important aspects is spending time and giving generously to the needy. Earlier this month the WalkWater Talent Advisors team spent time with the lovely kids at Vidyagokula Charitable Trust in Yelahanka, Bengaluru. It was indeed a humbling experience to see the joy on the faces of the lovely children and to admire the sincerity and commitment of their care givers. Also a timely reminder of how fortunate we all are and how we should never take this good fortune for granted but share it with the less fortunate. From all at WalkWater Talent – Happy and Blessed Christmas, filled with cheer and a warm happy and giving heart.",
    ],
    photos: [
      photo("orphanage-3", "Children of Vidyagokula dancing during the visit"),
      photo("orphanage-2", "Children of Vidyagokula seated and watching the programme"),
      photo("orphanage-1", "WalkWater team outside Vidyagokula Charitable Trust in Bengaluru"),
    ],
  },
  {
    heading: "Reconstruction & Refurbishment of the Entire Toilet Block",
    text: [
      "WalkWater has been working with a rural school, Sane Guruji Vidyalay, that is based in Thane district, Ambernath taluka, Maharashtra. The school is part of the Zilla Parishad and has close to 150 students studying in the 8th / 9th / 10th standard. While the school is funded by the Zilla Parishad, these funds are inadequate for all their needs.",
      "We have been engaged with the School Trust in understanding their needs and some of the on-ground constraints faced by them. One of their basic requirements was the construction of separate toilet blocks for boys and girls. We found that the existing toilet block was badly depleted and in a very bad condition. This was a huge challenge for the girl students and also became a reason for them to stay away from school.",
      "We have partnered with the School Trust and have completed the reconstruction and refurbishment of the entire toilet block within a period of 30 days.",
      "This initiative has helped address a key hygiene and safety issue at the school and the smiles of the students and the goodwill of the School Trust and Teachers continues to motivate us to keep contributing to society.",
    ],
    photos: [
      photo("toilet-block-1", "Old school toilet block before the reconstruction"),
      photo("toilet-block-2", "Rebuilt school toilet block after the refurbishment"),
      photo("toilet-block-4", "New cubicle inside the refurbished toilet block"),
      photo("toilet-block-6", "Speaker addressing the school at the inauguration"),
      photo("toilet-block-3", "New washbasins inside the refurbished toilet block"),
      photo("toilet-block-5", "Villagers standing beside the new toilet block"),
      photo("toilet-block-7", "Felicitation at the inauguration of the toilet block"),
    ],
  },
  {
    heading: "A visit to the Old Age Home – “Sisters of the Poor”",
    text: ["A well spent day and time with the older folks filled with a lot of fun and game sessions."],
    photos: [
      photo("old-age-home-1", "WalkWater team handing over a donated appliance at the old age home"),
      photo("old-age-home-2", "Residents of the old age home seated in wheelchairs"),
      photo("old-age-home-3", "WalkWater team clapping along during a game session"),
      photo("old-age-home-4", "Group photo of the WalkWater team at the old age home"),
    ],
  },
  {
    heading: "Plantation Participation Conducted by Say Trees",
    text: [
      <>We work together every year with SayTrees Environmental Trust ({siteLink("www.saytrees.org")}) in planting trees and thereby contribute our bit in conserving our greenery and environment</>,
    ],
    photos: [
      photo("saytrees-5", "Two WalkWater volunteers digging with hoes"),
      photo("saytrees-6", "Volunteer planting a sapling with SayTrees"),
      photo("saytrees-7", "WalkWater team members and a child at the plantation"),
      photo("saytrees-8", "WalkWater team behind a SayTrees banner"),
      photo("saytrees-1", "Grown trees at a SayTrees plantation"),
      photo("saytrees-2", "Two volunteers planting a young tree"),
      photo("saytrees-3", "Four volunteers standing at the plantation site"),
      photo("saytrees-4", "WalkWater team digging pits for saplings"),
    ],
  },
  {
    heading: "This has Now Become a Bio Diversity Park",
    photos: [
      photo("bio-diversity-park-1", "Trees grown into a bio diversity park"),
      photo("bio-diversity-park-2", "Path through the bio diversity park"),
      photo("bio-diversity-park-3", "Dense greenery at the bio diversity park"),
    ],
  },
  {
    heading: "Philanthropy",
    text: [
      <>We have worked together with and contributed to organizations such as Sneha Care Home, a residential school for children infected with HIV and Jeevarathni Foundation ({siteLink("www.jeevarathnifoundation.org")}), an organisation working to improve the lives of economically and emotionally deprived children, specially abled children and the aged living in poverty and injustice.</>,
    ],
    photos: [
      photo("philanthropy-1", "Building of Sneha Care Home"),
      photo("philanthropy-5", "Group seated together during a visit to Sneha Care Home"),
      photo("philanthropy-2", "Sneha Care Home decorated for a celebration"),
      photo("philanthropy-6", "Girls holding pink balloons at the care home"),
      photo("philanthropy-7", "Children playing with balloons"),
      photo("philanthropy-8", "Children enjoying a balloon game with volunteers"),
      photo("philanthropy-3", "Snehadaan signboard at the entrance"),
      photo("philanthropy-4", "Sneha Care Home logo"),
    ],
  },
];

const CsrPage = () => (
  <>
    <PageHero
      title="Corporate Social Responsibility"
      desc="Commitment is one of our core values, and this extends to all our stakeholders – our Clients, Candidates, Team and Society. WalkWater believes that we need to be responsible corporate citizens and thereby work on providing wider impact to our society. Besides being ethical and honest across all our business or financial practices, WalkWater has taken initiatives to improve our environment and assist organizations working on helping the community. We continue to make efforts towards building a better society."
      descClassName="max-w-[64rem]"
      img="/images/banners/csr-water-drop.webp"
      alt="Ripples spreading from a single drop of water"
    />
    <section className="py-section bg-[#ffffff]">
      <div className="container h-fit! space-y-14 md:space-y-20">
        {initiatives.map((item) => (
          <article key={item.heading} className="space-y-6 md:space-y-10">
            <TextBlock heading={item.heading} text={item.text} className="max-w-[55rem]" />
            <PhotoRow photos={item.photos} label={`Photos: ${item.heading}`} />
          </article>
        ))}
      </div>
    </section>
  </>
);

export default CsrPage;

export const metadata = createPageMetadata("/about/csr-impact");
