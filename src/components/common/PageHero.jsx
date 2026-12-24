"use client";
import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Photo banner that opens an inner page. The header sits over it, so list the page's path in
// Header's heroPages to keep the bar transparent there.
const PageHero = ({ title, desc, img }) => {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(imgRef.current, { scale: 1.12, duration: 2, ease: "power3.out" });
      gsap.to(imgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  });

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#0b1620] text-white center pt-header h-[26rem] md:h-[38vw] md:min-h-[24rem] md:max-h-[80svh]"
    >
      <div ref={imgRef} className="absolute inset-0 -z-20">
        <Image src={img} alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[#0b1620]/45" />

      <div className="container h-fit! text-center">
        <h1 data-heading-effect className="w-fit mx-auto">{title}</h1>
        <p data-para-effect className="section-desc mt-4 max-w-[44rem] mx-auto">{desc}</p>
      </div>
    </section>
  );
};

export default PageHero;
