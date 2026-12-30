"use client";
import React from "react";
import { Link } from "next-view-transitions";
import { markNavigated } from "@/utils/navigation";

const isExternal = (href) => /^(https?:|mailto:|tel:)/.test(href);

// Every internal link goes through here: Next.js loads the page ahead of time and the browser fades
// from one page to the next (styles under "Page transition" in globals.css).
const CustomLink = ({ href, label, children, onClick, ...props }) => {
  if (isExternal(href)) {
    return (
      <a href={href} onClick={onClick} {...props}>
        {children || label}
      </a>
    );
  }

  const handleClick = (e) => {
    markNavigated();
    onClick?.(e);
  };

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children || label}
    </Link>
  );
};

export default CustomLink;
