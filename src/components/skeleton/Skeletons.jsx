import React from "react";

// Shapes shown while a page is on its way. They follow the real layouts, so nothing jumps when the page lands.
const Bar = ({ className = "" }) => <div className={`skeleton rounded-md ${className}`} />;

const Status = () => <p role="status" className="sr-only">Loading page</p>;

const HeroShape = () => (
  <div className="page-hero relative overflow-hidden bg-navy center">
    <div className="container h-fit! flex flex-col items-center gap-5">
      <Bar className="skeleton-dark h-12 md:h-16 w-3/4 md:w-[34rem]" />
      <Bar className="skeleton-dark h-5 w-full md:w-[42rem]" />
      <Bar className="skeleton-dark h-5 w-2/3 md:w-[28rem]" />
    </div>
  </div>
);

const TextShape = ({ lines = 6 }) => (
  <div className="max-w-[47rem] mx-auto flex flex-col items-center gap-3">
    <Bar className="mb-3 h-9 w-1/2" />
    {Array.from({ length: lines }, (_, i) => (
      <Bar key={i} className={`h-4 ${i % 3 === 2 ? "w-2/3" : "w-full"}`} />
    ))}
  </div>
);

const CardShapes = ({ count = 3, className = "aspect-316/380" }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-grid">
    {Array.from({ length: count }, (_, i) => (
      <div key={i} className={`rounded-2xl border border-line bg-tint p-3 ${className}`}>
        <div className="skeleton rounded-xl aspect-296/227" />
        <div className="px-2 pt-5 space-y-3">
          <Bar className="h-6 w-4/5" />
          <Bar className="h-4 w-full" />
          <Bar className="h-4 w-2/3" />
        </div>
      </div>
    ))}
  </div>
);

// Pages with a photo banner and centred text
export const HeroPageSkeleton = () => (
  <div aria-busy="true">
    <Status />
    <HeroShape />
    <div className="container h-fit! py-section space-y-section">
      <TextShape lines={9} />
      <CardShapes />
    </div>
  </div>
);

// Lists of articles
export const InsightsSkeleton = () => (
  <div aria-busy="true">
    <Status />
    <HeroShape />
    <div className="container h-fit! py-section space-y-9">
      <Bar className="mx-auto h-9 w-2/3 md:w-[20rem]" />
      <CardShapes count={6} />
    </div>
  </div>
);

// One article or case study
export const ArticleSkeleton = () => (
  <div aria-busy="true" className="pt-header">
    <Status />
    <div className="container h-fit! py-8 md:py-10">
      <Bar className="h-5 w-2/3 md:w-[20rem]" />
      <div className="skeleton mt-6 aspect-3/2 md:aspect-2/1 rounded-3xl" />
      <Bar className="mt-10 h-11 w-4/5 md:w-1/2" />
      <div className="mt-14 grid md:grid-cols-[minmax(0,645fr)_minmax(0,284fr)] gap-10 md:gap-[3.5rem]">
        <div className="space-y-3">
          {Array.from({ length: 12 }, (_, i) => (
            <Bar key={i} className={`h-4 ${i % 4 === 3 ? "w-1/2" : "w-full"}`} />
          ))}
        </div>
        <div className="skeleton rounded-3xl h-[22rem] max-md:hidden" />
      </div>
    </div>
  </div>
);

// Home: the video screen, then the first section
export const HomeSkeleton = () => (
  <div aria-busy="true">
    <Status />
    <div className="h-screen bg-navy">
      <div className="skeleton skeleton-dark size-full" />
    </div>
    <div className="container h-fit! py-section">
      <TextShape />
    </div>
  </div>
);
