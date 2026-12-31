import React from "react";
import CustomLink from "@/components/common/CustomLink";
import SkeletonImage from "@/components/common/SkeletonImage";

const shade = "absolute inset-0 -z-10 bg-linear-to-t from-navy from-5% via-navy/55 via-50% to-navy/15";

// Small photo with its title over it (Talent Advisory)
export const PhotoTile = ({ title, img }) => (
  <li className="group relative isolate overflow-hidden rounded-2xl aspect-408/248 flex items-end p-5 md:p-7 bg-navy">
    <div className="absolute inset-0 -z-20">
      <SkeletonImage data-img-effect src={img} alt={title} fill sizes="(min-width: 768px) 30vw, 92vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
    </div>
    <div className={shade} />
    <h3 className="text-[1.25rem]! text-[#ffffff] text-wrap! max-w-[13rem]">{title}</h3>
  </li>
);

// Case study card: tags and title over a photo; on hover the photo blurs to brand blue and the button appears.
// The whole card is the link, so touch screens keep the first view and open the page with a tap.
const CaseStudyCard = ({ study }) => (
  <CustomLink
    href={`/case-studies/${study.slug}`}
    aria-label={study.title}
    className="group relative isolate flex flex-col justify-between overflow-hidden rounded-2xl aspect-408/460 p-5 md:p-7 bg-navy text-[#ffffff] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-green"
  >
    <span className="absolute inset-0 -z-20">
      <SkeletonImage data-img-effect src={study.imgCard || study.img} alt="" fill sizes="(min-width: 768px) 31vw, 84vw" className="object-cover" style={{ objectPosition: study.imgCard ? undefined : study.imgFocus }} />
    </span>
    <span className={shade} />

    <span className="flex flex-wrap gap-2 pr-6">
      {study.tags.map((tag) => (
        <span key={tag} className="rounded-lg bg-[#ffffff] px-2.5 py-1 text-base leading-tight text-blue">{tag}</span>
      ))}
    </span>
    <span className="text-[1.25rem] font-bold leading-snug line-clamp-5">{study.title}</span>

    <span className="absolute inset-0 flex flex-col justify-between p-5 md:p-7 bg-blue/75 backdrop-blur-xl opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:opacity-100">
      <span aria-hidden="true" className="text-[1.25rem] font-bold leading-snug line-clamp-6 translate-y-6 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">{study.title}</span>
      <span aria-hidden="true" className="rounded-full bg-green py-2.5 text-center text-sm font-bold translate-y-4 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">Learn More</span>
    </span>
  </CustomLink>
);

export default CaseStudyCard;
