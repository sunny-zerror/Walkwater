import { siteRoutes } from "@/config/site";
import { insightsData } from "@/data/insightsData";
import { caseStudySlugs } from "@/lib/caseStudies";
import { categories } from "@/lib/insights";
import { absoluteUrl } from "@/utils/url";

export default function sitemap() {
  const newest = insightsData[0].date;

  return [
    ...siteRoutes
      .filter((route) => !route.noIndex)
      .map((route) => ({
        url: absoluteUrl(route.path),
        ...(route.path === "/" || route.path === "/insights" ? { lastModified: newest } : {}),
        changeFrequency: route.path === "/" || route.path === "/insights" ? "weekly" : "monthly",
        priority: route.priority,
      })),
    ...categories.map(({ slug }) => ({ url: absoluteUrl(`/insights/category/${slug}`), changeFrequency: "weekly", priority: 0.5 })),
    ...insightsData.map(({ slug, date }) => ({ url: absoluteUrl(`/insights/${slug}`), lastModified: date, changeFrequency: "yearly", priority: 0.6 })),
    ...caseStudySlugs.map((slug) => ({ url: absoluteUrl(`/case-studies/${slug}`), changeFrequency: "yearly", priority: 0.6 })),
  ];
}
