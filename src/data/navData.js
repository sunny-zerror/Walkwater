import {
  CareersIcon, CompanyIcon, ConsumerIcon, DigitalIcon, DiversityIcon, EnergyIcon, EventsIcon, FinanceIcon, HandshakeIcon,
  IdeaIcon, ImpactIcon, LeaderSearchIcon, MedicineIcon, RocketIcon, TalentCoreIcon,
} from "@/components/icons/LineIcons";

// Shown beside the open menu. The three newest articles; update when a new one is published.
export const recentInsights = [
  {
    title: "From Listing to Lasting: Building a High-Performing Team Beyond the IPO",
    date: "09 Dec 2026",
    image: "/images/insights/from-listing-to-lasting-building-a-high-performing-team-beyond-the-ipo.webp",
    href: "/insights/from-listing-to-lasting-building-a-high-performing-team-beyond-the-ipo",
  },
  {
    title: "The Strategic Evolution of India’s Pharma and Healthcare Companies in the Next Decade",
    date: "01 Jul 2026",
    image: "/images/insights/the-strategic-evolution-of-indias-pharma-and-healthcare-companies-in-the-next-decade.webp",
    href: "/insights/the-strategic-evolution-of-indias-pharma-and-healthcare-companies-in-the-next-decade",
  },
  {
    title: "ESG Leadership",
    date: "06 Mar 2026",
    image: "/images/insights/esg-leadership.webp",
    href: "/insights/esg-leadership",
  },
];

// section: first part of the address, used to mark the open page in the menu
export const navItems = [
  {
    label: "About Us",
    section: "/about",
    items: [
      {
        label: "Company",
        desc: "Learn about our mission, values, and the team behind WalkWater.",
        href: "/about/company",
        Icon: CompanyIcon,
      },
      {
        label: "CSR & Impact",
        desc: "Driving meaningful change through corporate social responsibility.",
        href: "/about/csr-impact",
        Icon: ImpactIcon,
      },
      {
        label: "Events & Media",
        desc: "Stay updated with our latest events, news, and media coverage.",
        href: "/about/events-media",
        Icon: EventsIcon,
      },
      {
        label: "Careers",
        desc: "Join our team and build a career that makes a difference.",
        href: "/about/careers",
        Icon: CareersIcon,
      },
    ],
  },
  {
    label: "Expertise",
    section: "/expertise",
    items: [
      {
        label: "CEO and Board Search",
        desc: "The future belongs to leaders who can navigate constant change.",
        href: "/expertise/ceo-board-search",
        Icon: LeaderSearchIcon,
      },
      {
        label: "Talent Core",
        desc: "Matching exceptional talent with ambitious organizations.",
        href: "/expertise/talent-core",
        Icon: TalentCoreIcon,
      },
      {
        label: "Talent Advisory",
        desc: "Turning talent data into strategic business advantage.",
        href: "/expertise/talent-advisory",
        Icon: IdeaIcon,
      },
      {
        label: "Entrepreneurial Services",
        desc: "The right leaders for businesses shaping the future.",
        href: "/expertise/entrepreneurial-services",
        Icon: RocketIcon,
      },
      {
        label: "Diversity",
        desc: "Insight-led research for a diverse and dynamic India.",
        href: "/expertise/diversity",
        Icon: DiversityIcon,
      },
      {
        label: "PE & VC",
        desc: "Strategic talent partnerships for investment-driven growth.",
        href: "/expertise/pe-vc",
        Icon: HandshakeIcon,
      },
    ],
  },
  {
    label: "Industry Verticals",
    section: "/industry",
    items: [
      {
        label: "Industrial, Energy & Process",
        desc: "Building future-ready leaders for industrial and energy growth.",
        href: "/industry/industrial-energy-process",
        Icon: EnergyIcon,
      },
      {
        label: "Technology & Digital",
        desc: "Finding exceptional talent to accelerate business transformation.",
        href: "/industry/technology-digital",
        Icon: DigitalIcon,
      },
      {
        label: "Consumer, Retail, Media & Services",
        desc: "Helping brands find leaders who inspire growth and customer loyalty.",
        href: "/industry/consumer-retail-media",
        Icon: ConsumerIcon,
      },
      {
        label: "Pharma, Healthcare & Lifesciences",
        desc: "Helping healthcare businesses build stronger leadership teams.",
        href: "/industry/pharma-healthcare",
        Icon: MedicineIcon,
      },
      {
        label: "Banking, Financial Services & Consulting",
        desc: "Connecting financial organizations with leaders who drive growth and innovation.",
        href: "/industry/banking-financial-services",
        Icon: FinanceIcon,
      },
    ],
  },
  {
    label: "Insights",
    section: "/insights",
    href: "/insights",
  },
];
