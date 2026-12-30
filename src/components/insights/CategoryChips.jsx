import React from "react";
import CustomLink from "@/components/common/CustomLink";
import { categories } from "@/lib/insights";

const CategoryChips = ({ active, className = "" }) => (
  <ul className={`flex flex-wrap gap-x-2 gap-y-2 ${className}`}>
    {categories.map(({ slug, label }) => (
      <li key={slug}>
        <CustomLink
          href={`/insights/category/${slug}`}
          aria-current={slug === active ? "true" : undefined}
          className={`block rounded-full px-3.5 py-1.5 text-base transition-colors duration-300 ${slug === active ? "bg-green text-[#ffffff]" : "text-body hover:bg-blue hover:text-[#ffffff]"}`}
        >
          {label}
        </CustomLink>
      </li>
    ))}
  </ul>
);

export default CategoryChips;
