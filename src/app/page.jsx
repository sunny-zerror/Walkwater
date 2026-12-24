import Hero from "@/components/home/Hero";
import AboutUs from "@/components/home/AboutUs";
import { createPageMetadata } from "@/lib/seo";
import IndustryVerticals from "@/components/home/IndustryVerticals";
import Leadership from "@/components/home/Leadership";
import Testimonials from "@/components/home/Testimonials";
import Insights from "@/components/home/Insights";
import GlobalPresence from "@/components/home/GlobalPresence";
import WhatWeDo from "@/components/home/WhatWeDo";
import BusinessImpact from "@/components/home/BusinessImpact";
import WhyChooseUs from "@/components/home/WhyChooseUs";

const HomePage = () => {
  return (
    <>
    <Hero />
      <AboutUs />
      <BusinessImpact />
      <WhatWeDo/>
      <WhyChooseUs />
      <IndustryVerticals/>
      <Insights />
      <GlobalPresence />
    </>
  );
};

export default HomePage;

export async function generateMetadata() {
  return createPageMetadata("/");
}
