"use client";
import React, { useRef } from "react";
import Image from "next/image";
import PageReady from "./PageReady";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Photo banner that opens an inner page. The header sits over it.
// `alt` describes the photo; `desc` is optional.
const PageHero = ({ title, desc, img, alt = "", descClassName = "max-w-[44rem]" }) => {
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
    <section ref={sectionRef} className="page-hero relative isolate overflow-hidden bg-navy text-white center">
      <PageReady />
      <div ref={imgRef} className="absolute inset-0 -z-20">
        <Image src={img} alt={alt} fill priority fetchPriority="high" sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-navy/45" />

      <div className="container h-fit! text-center">
        <h1 data-heading-effect className="w-fit mx-auto">{title}</h1>
        {desc && <p data-para-effect className={`section-desc mt-4 mx-auto ${descClassName}`}>{desc}</p>}
      </div>
    </section>
  );
};

export default PageHero;
