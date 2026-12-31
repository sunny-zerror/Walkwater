"use client";
import React, { useState } from "react";
import SkeletonImage from "@/components/common/SkeletonImage";
import WaveBackground from "@/components/common/WaveBackground";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { RiAddLine, RiSubtractLine } from "@remixicon/react";
import { CoverageIcon, KnowledgeIcon, PartneringIcon } from "@/components/icons/LineIcons";

const reasons = [
  {
    title: "Intensive Client Partnering",
    desc: "Our intensive client partnering approach involves a deep understanding of client requirements, appreciating their business, context and culture and combining this with actionable insight from the market. Whether a fast evolving start up, a global MNC or an Indian Business House, our consultants are able to quickly adapt to changing needs and deliver quick results.",
    Icon: PartneringIcon,
    img: "/images/homepage/why_choose_us/water-handshake.webp",
    alt: "Handshake where one of the hands is made of water",
  },
  {
    title: "Domain Knowledge",
    desc: "Each industry operates with its own set of technical and business nuances and context. A clear understanding of the domain is critical for finding the right leaders. The WalkWater team consists of industry experts with an in-depth understanding of specific domains, strong network of relationships and a consultative approach to advising clients on changing trends in their sectors. Many of our Practice Leaders started their careers in the industry sectors they now lead, at WalkWater and this is a key differentiator.",
    Icon: KnowledgeIcon,
    img: "/images/homepage/why_choose_us/water-droplet.webp",
    alt: "Water droplet above spreading ripples",
  },
  {
    title: "Global Coverage",
    desc: "Since inception, one of the stated goals of WalkWater has been to provide global coverage to all our clients, which means access to talent worldwide and execute searches globally. WalkWater has successfully closed searches in multiple global locations – South East Asia, Russia, the Middle East, Europe and the United States.",
    Icon: CoverageIcon,
    img: "/images/homepage/why_choose_us/glass-globe.webp",
    alt: "Glass globe resting on rippling water",
  },
];

const WhyChooseUs = () => {
  const [open, setOpen] = useState(0);
  // The photo stays on the last opened reason when every panel is closed
  const [shown, setShown] = useState(0);

  const toggle = (i) => {
    setOpen(open === i ? null : i);
    setShown(i);
  };

  // Opening a panel can change the page height, which moves every scroll trigger below it
  const onPanelResized = (e) => {
    if (e.target === e.currentTarget && e.propertyName === "grid-template-rows") ScrollTrigger.refresh();
  };

  return (
    <section className="relative overflow-clip bg-blue py-section text-white">
      <WaveBackground />

      <div className="container h-fit! relative z-10 space-y-stack">
        <h2 data-heading-effect className="section-title w-fit mx-auto text-center">
          Why Our Clients Choose Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[8fr_9fr] gap-x-[4.5rem] gap-y-8">
          {/* Photos are stacked; the active one fades in.
              On desktop the frame has no height of its own, so it always matches the reasons beside it */}
          <div className="relative aspect-square md:aspect-auto overflow-hidden rounded-2xl bg-placeholder">
            {reasons.map((item, i) => (
              <SkeletonImage
                key={item.title}
                skeleton={shown === i}
                src={item.img}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 45vw, 92vw"
                className={`object-cover transition-opacity duration-700 ease-out ${shown === i ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>

          <div>
            {reasons.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={item.title}
                  className={`border-white/25 ${i > 0 ? "pt-8 md:pt-10" : ""} ${i < reasons.length - 1 ? "border-b pb-8 md:pb-10" : ""}`}
                >
                  <h3 className="h5">
                    <button
                      type="button"
                      id={`why-trigger-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`why-panel-${i}`}
                      onClick={() => toggle(i)}
                      className="group w-full flex items-center gap-x-4 text-left"
                    >
                      <item.Icon className="size-10 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                      <span className="flex-1">{item.title}</span>
                      <span className={`relative size-10 shrink-0 center rounded-full border transition-colors duration-300 ${isOpen ? "border-green bg-green" : "border-white/20 bg-white/10 group-hover:bg-green group-hover:border-green"}`}>
                        <RiAddLine size={20} aria-hidden="true" className={`absolute transition-all duration-500 ${isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`} />
                        <RiSubtractLine size={20} aria-hidden="true" className={`absolute transition-all duration-500 ${isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`why-panel-${i}`}
                    role="region"
                    aria-labelledby={`why-trigger-${i}`}
                    onTransitionEnd={onPanelResized}
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className={`overflow-hidden transition-[opacity,visibility] duration-500 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
                      <p className="pt-5 leading-relaxed text-white/90">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
