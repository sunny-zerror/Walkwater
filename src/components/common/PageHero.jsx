import React from "react";
import SkeletonImage from "@/components/common/SkeletonImage";
import PageReady from "./PageReady";

// Photo banner that opens an inner page. The header sits over it.
// `alt` describes the photo; `desc` is optional. `focus` is the part of a wide photo that phones show, from 0% (left) to 100% (right).
const PageHero = ({ title, desc, img, alt = "", focus = "50%", descClassName = "max-w-[44rem]" }) => (
  <section className="page-hero relative isolate overflow-hidden bg-navy text-white center">
    <PageReady />
    <div className="absolute inset-0 -z-20">
      <SkeletonImage dark src={img} alt={alt} fill priority fetchPriority="high" sizes="(min-width: 768px) 100vw, 300vw" className="object-cover max-md:object-(--focus)" style={{ "--focus": `${focus} 50%` }} />
    </div>
    <div className="absolute inset-0 -z-10 bg-navy/45" />

    <div className="container h-fit! text-center">
      <h1 data-heading-effect className="w-fit mx-auto">{title}</h1>
      {desc && <p className={`section-desc mt-4 mx-auto ${descClassName}`}>{desc}</p>}
    </div>
  </section>
);

export default PageHero;
