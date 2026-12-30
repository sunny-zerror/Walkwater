import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/utils/url";

const organization = { "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name, url: siteConfig.url };

// Who we are, on every page
export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...organization,
      logo: absoluteUrl("/logo_box.jpeg"),
      description: siteConfig.description,
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      foundingDate: "2011",
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.state,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country,
      },
      sameAs: Object.values(siteConfig.socials),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.name,
      url: siteConfig.url,
      inLanguage: siteConfig.language,
      publisher: { "@id": organization["@id"] },
    },
  ],
};

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(({ label, path }, i) => ({ "@type": "ListItem", position: i + 1, name: label, item: absoluteUrl(path) })),
});

export const articleSchema = ({ title, description, img, date, path }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  ...(img ? { image: absoluteUrl(img) } : {}),
  ...(date ? { datePublished: date } : {}),
  author: organization,
  publisher: organization,
  mainEntityOfPage: absoluteUrl(path),
});
