import React from "react";
import CustomLink from "@/components/common/CustomLink";

// Square card with an icon on top and its name at the bottom; turns green on hover.
// With an href the whole card is a link.
const IconTile = ({ title, desc, Icon, href }) => {
  const Tag = href ? CustomLink : "div";

  return (
    <Tag
      {...(href ? { href } : {})}
      data-card
      className="group flex flex-col justify-between gap-6 h-full min-h-[14rem] md:aspect-square rounded-2xl border border-line bg-tint p-5 md:p-6 transition-colors duration-300 hover:bg-green hover:border-green"
    >
      <span className="size-14 md:size-[4rem] shrink-0 rounded-full center bg-[#ffffff] text-blue transition-colors duration-300 group-hover:bg-[#ffffff]/20 group-hover:text-[#ffffff]">
        <Icon className="size-7 md:size-8" aria-hidden="true" />
      </span>
      <span className="block">
        <span className="block text-[1.25rem] font-bold leading-tight text-blue transition-colors duration-300 group-hover:text-[#ffffff]">{title}</span>
        {desc && <span className="mt-2 block text-sm leading-snug text-body transition-colors duration-300 group-hover:text-[#ffffff]">{desc}</span>}
      </span>
    </Tag>
  );
};

export default IconTile;
