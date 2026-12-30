import { insightsData } from "@/data/insightsData";

export const categories = [
  { slug: "bfsi", label: "BFSI" },
  { slug: "consumer", label: "Consumer" },
  { slug: "technology", label: "Technology" },
  { slug: "general", label: "General" },
  { slug: "in-the-news", label: "In The News" },
  { slug: "pharma", label: "Pharma" },
  { slug: "industrial", label: "Industrial" },
];

export const sections = [
  { id: "thought-leadership", heading: "Thought Leadership" },
  { id: "blogs", heading: "Blogs" },
  { id: "news", heading: "In the News" },
];

// What a card needs, so pages only send that much to the browser
export const toCard = ({ slug, title, desc, img }) => ({ slug, title, desc, img });

export const getInsight = (slug) => insightsData.find((item) => item.slug === slug);

export const getInsightText = async (slug) => (await import(`@/content/insights/${slug}.json`)).default;

export const latestInsights = (count) => insightsData.slice(0, count).map(toCard);

export const insightsIn = (key, value) => insightsData.filter((item) => item[key] === value).map(toCard);

// Same category first, then the newest of the rest
export const relatedInsights = (insight, count = 6) => {
  const others = insightsData.filter((item) => item.slug !== insight.slug && item.section !== "news");
  const same = others.filter((item) => item.category === insight.category);
  return [...same, ...others.filter((item) => item.category !== insight.category)].slice(0, count).map(toCard);
};

// The articles before and after this one in its own section
export const neighbours = (insight) => {
  const list = insightsData.filter((item) => item.section === insight.section);
  const index = list.findIndex((item) => item.slug === insight.slug);
  return { previous: list[index - 1], next: list[index + 1] };
};

export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
