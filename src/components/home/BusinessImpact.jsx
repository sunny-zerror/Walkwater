"use client";
import React, { useRef } from "react";
import WaveBackground from "@/components/common/WaveBackground";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { title: "Key clients served", value: 500 },
  { title: "Executive searches completed", value: 1200 },
  { title: "Bespoke talent advisory projects delivered", value: 60 },
  { title: "Countries with international searches completed", value: 10 },
];

const BusinessImpact = () => {
  const sectionRef = useRef(null);

  // Numbers count up as their cards fade in (the fade itself is GlobalCardReveal).
  // The final figures are in the markup, so they still read correctly without the animation.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".stat-number").forEach((el, i) => {
        const counter = { value: 0 };
        const render = () => { el.textContent = `${Math.round(counter.value)}+`; };
        render();
        gsap.to(counter, {
          value: Number(el.dataset.value),
          duration: 1.8,
          delay: i * 0.12,
          ease: "power2.out",
          onUpdate: render,
          scrollTrigger: {
            trigger: ".stat-grid",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    });
    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative overflow-clip bg-blue py-section">
      <WaveBackground />

      <div className="container h-fit! relative z-10 space-y-stack">
        <h2 data-heading-effect className="section-title w-fit mx-auto text-center text-white">
          15 Years of Creating Business Impact
        </h2>

        <div className="stat-grid grid grid-cols-2 md:grid-cols-4 gap-grid">
          {stats.map((item) => (
            <div
              key={item.title}
              data-card
              className="bg-[#ffffff] rounded-2xl px-4 py-8 md:px-10 md:pt-12 md:pb-14 text-center"
            >
              <p data-value={item.value} className="stat-number text-4xl md:text-6xl font-bold leading-none text-green">
                {item.value}+
              </p>
              <p className="mt-4 md:mt-6 leading-snug text-balance text-slate">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessImpact;
