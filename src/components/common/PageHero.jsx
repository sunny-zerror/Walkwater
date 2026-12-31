import React from "react";
import SkeletonImage from "@/components/common/SkeletonImage";
import PageReady from "./PageReady";

// Photo banner that opens an inner page. The header sits over it.
// `alt` describes the photo; `desc` is optional.
const PageHero = ({ title, desc, img, alt = "", descClassName = "max-w-[44rem]" }) => (
  <section className="page-hero relative isolate overflow-hidden bg-navy text-white center">
    <PageReady />
    <div className="absolute inset-0 -z-20">
      <SkeletonImage dark src={img} alt={alt} fill priority fetchPriority="high" sizes="100vw" className="object-cover" />
    </div>
    <div className="absolute inset-0 -z-10 bg-navy/45" />

    <div className="container h-fit! text-center">
      <h1 data-heading-effect className="w-fit mx-auto">{title}</h1>
      {desc && <p className={`section-desc mt-4 mx-auto ${descClassName}`}>{desc}</p>}
    </div>
  </section>
);

export default PageHero;
