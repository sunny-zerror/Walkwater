import React from "react";
import CustomLink from "@/components/common/CustomLink";

// Square blue card with an icon on top and its name at the bottom, all in white; turns green on hover.
// With an href the whole card is a link.
const IconTile = ({ title, desc, Icon, href }) => {
  const Tag = href ? CustomLink : "div";

  return (
    <Tag
      {...(href ? { href } : {})}
      className="group flex flex-col justify-between gap-6 h-full min-h-[14rem] md:aspect-square rounded-2xl border border-blue bg-blue text-[#ffffff] p-5 md:p-6 transition-colors duration-300 hover:bg-green hover:border-green"
    >
      <span className="size-14 md:size-[4rem] shrink-0 rounded-full center bg-[#ffffff]/15 transition-colors duration-300 group-hover:bg-[#ffffff]/20">
        <Icon className="size-9 md:size-10" aria-hidden="true" />
      </span>
      <span className="block">
        <span className="block text-balance text-[1.25rem] font-bold leading-tight text-[#ffffff]">{title}</span>
        {desc && <span className="mt-2 block text-sm leading-snug text-[#ffffff]">{desc}</span>}
      </span>
    </Tag>
  );
};

export default IconTile;
