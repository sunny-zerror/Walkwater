"use client";
import React, { useState } from "react";
import { RiCheckLine, RiShareForwardLine, RiShareLine } from "@remixicon/react";

// Opens the phone's share sheet, or copies the link where there is none.
// compact: the square icon on cards; otherwise the green "Share" pill on an article.
const ShareButton = ({ path, title, compact = false }) => {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = new URL(path, window.location.origin).href;
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // The visitor closed the share sheet
    }
  };

  if (compact) {
    const Icon = copied ? RiCheckLine : RiShareLine;
    return (
      <button
        type="button"
        onClick={share}
        aria-label={copied ? "Link copied" : `Share ${title}`}
        className="absolute top-3 right-3 z-20 size-10 rounded-lg center bg-[#ffffff] text-blue transition-colors duration-300 hover:bg-blue hover:text-[#ffffff]"
      >
        <Icon size={18} />
      </button>
    );
  }

  const Icon = copied ? RiCheckLine : RiShareForwardLine;
  return (
    <button
      type="button"
      onClick={share}
      className="shrink-0 flex items-center gap-2 rounded-full border border-green bg-green px-4 py-2.5 text-base text-[#ffffff] transition-colors duration-300 hover:bg-blue hover:border-blue"
    >
      {copied ? "Link copied" : "Share"} <Icon size={18} aria-hidden="true" />
    </button>
  );
};

export default ShareButton;
