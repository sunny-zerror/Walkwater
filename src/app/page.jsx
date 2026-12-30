import Hero from "@/components/home/Hero";
import AboutUs from "@/components/home/AboutUs";
import BusinessImpact from "@/components/home/BusinessImpact";
import WhatWeDo from "@/components/home/WhatWeDo";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import IndustryVerticals from "@/components/home/IndustryVerticals";
import Insights from "@/components/home/Insights";
import GlobalPresence from "@/components/home/GlobalPresence";
import { latestInsights } from "@/lib/insights";
import { createPageMetadata } from "@/lib/seo";

const HomePage = () => (
  <>
    <Hero />
    <AboutUs />
    <BusinessImpact />
    <WhatWeDo />
    <WhyChooseUs />
    <IndustryVerticals />
    <Insights insights={latestInsights(8)} />
    <GlobalPresence />
  </>
);

export default HomePage;

export const metadata = createPageMetadata("/");
