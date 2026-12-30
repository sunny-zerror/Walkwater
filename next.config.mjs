// Addresses of the previous website, sent on to their new pages so old links and search results keep working
const movedPages = {
  "/about": "/about/company",
  "/profile": "/about/company",
  "/meet-our-team": "/about/company",
  "/executive-search-process": "/about/company",
  "/corporate-social-responsibility": "/about/csr-impact",
  "/life-at-walkwater": "/about/careers",
  "/join-us": "/about/careers",
  "/events": "/about/events-media",
  "/news": "/insights/category/in-the-news",
  "/category/:category": "/insights/category/:category",
  "/contact-us": "/contact",
  "/what-we-do": "/expertise/ceo-board-search",
  "/expertise": "/expertise/ceo-board-search",
  "/ceo-and-board-search": "/expertise/ceo-board-search",
  "/talent-core": "/expertise/talent-core",
  "/talent-advisory": "/expertise/talent-advisory",
  "/entrepreneurial-services": "/expertise/entrepreneurial-services",
  "/diversity": "/expertise/diversity",
  "/pe-vc": "/expertise/pe-vc",
  "/industry": "/industry/industrial-energy-process",
  "/industry-verticals": "/industry/industrial-energy-process",
  "/industrial": "/industry/industrial-energy-process",
  "/technology-digital": "/industry/technology-digital",
  "/consumer-retail-media-services": "/industry/consumer-retail-media",
  "/pharma-healthcare-lifesciences": "/industry/pharma-healthcare",
  "/banking-financial-services-and-consulting": "/industry/banking-financial-services",
  "/international-presence": "/#global-presence",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    // Only the icons a page uses are sent to the browser
    optimizePackageImports: ["@remixicon/react"],
    // Pages already visited or preloaded open again straight from memory
    staleTimes: { dynamic: 60, static: 300 },
  },
  redirects: async () =>
    Object.entries(movedPages).map(([source, destination]) => ({ source, destination, permanent: true })),
};

export default nextConfig;
