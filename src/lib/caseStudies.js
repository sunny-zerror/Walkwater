import caseStudies from "@/content/caseStudies.json";

// Where each group of case studies is listed
const groupPages = {
  "ceo-board-search": { label: "CEO & Board Search", href: "/expertise/ceo-board-search" },
  "talent-advisory": { label: "Talent Advisory", href: "/expertise/talent-advisory" },
  diversity: { label: "Diversity", href: "/expertise/diversity" },
  industrial: { label: "Industrial, Energy & Process", href: "/industry/industrial-energy-process" },
  technology: { label: "Technology & Digital", href: "/industry/technology-digital" },
  consumer: { label: "Consumer, Retail, Media & Services", href: "/industry/consumer-retail-media" },
  pharma: { label: "Pharma, Healthcare & Lifesciences", href: "/industry/pharma-healthcare" },
};

export const caseStudiesIn = (group, sector) =>
  caseStudies.filter((study) => study.group === group && (!sector || study.sector === sector));

export const getCaseStudy = (slug) => caseStudies.find((study) => study.slug === slug);

export const caseStudySlugs = [...new Set(caseStudies.map((study) => study.slug))];

export const groupPage = (group) => groupPages[group];

export const relatedCaseStudies = (study) =>
  caseStudies.filter((item) => item.group === study.group && item.slug !== study.slug);
