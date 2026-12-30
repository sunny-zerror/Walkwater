import React from "react";
import CustomLink from "@/components/common/CustomLink";
import ShareButton from "@/components/common/ShareButton";
import SkeletonImage from "@/components/common/SkeletonImage";

// Card of one article. The title's link stretches over the whole card; the share button stays above it.
const InsightCard = ({ insight, className = "", ...props }) => {
  const href = `/insights/${insight.slug}`;

  return (
    <article
      data-card
      className={`group relative h-full rounded-2xl border border-line bg-tint p-3 flex flex-col transition-colors duration-300 hover:bg-green hover:border-green focus-within:border-blue ${className}`}
      {...props}
    >
      <div className="relative aspect-296/227 rounded-xl overflow-hidden bg-placeholder">
        <div data-card-media className="absolute inset-0">
          <SkeletonImage
            src={insight.img}
            alt={insight.title}
            fill
            sizes="(min-width: 768px) 31vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <ShareButton path={href} title={insight.title} compact />
      </div>

      <div className="px-2 pt-4 pb-4">
        <h3 className="text-[1.5rem]! text-blue line-clamp-2 transition-colors duration-300 group-hover:text-[#ffffff]">
          <CustomLink href={href} className="outline-none after:absolute after:inset-0 after:z-10">{insight.title}</CustomLink>
        </h3>
        <p className="mt-2 leading-normal line-clamp-2 transition-colors duration-300 group-hover:text-[#ffffff]">{insight.desc}</p>
      </div>
    </article>
  );
};

export default InsightCard;
