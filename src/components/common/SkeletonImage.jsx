"use client";
import React, { useCallback, useState } from "react";
import Image from "next/image";
import { RiImageLine } from "@remixicon/react";

// Drop-in for next/image, for photos and icons alike: a soft light keeps passing over the box until the image has
// loaded. The box around it needs `relative` (and `overflow-hidden` with rounded corners).
// Add data-img-effect to also fade the image in on scroll (GlobalImgReveal), and dark on a dark box.
// Without a src the box stays a placeholder, so a page is ready for a photo that comes later.
const SkeletonImage = ({ src, alt = "", className = "", dark = false, skeleton = true, onLoad, onError, ...props }) => {
  const [loadedSrc, setLoadedSrc] = useState(null);

  // A cached image can finish before React attaches onLoad
  const ref = useCallback((node) => {
    if (node?.complete && node.naturalWidth) setLoadedSrc(src);
  }, [src]);

  const block = `skeleton ${dark ? "skeleton-dark" : ""} absolute inset-0`;

  if (!src) {
    return (
      <span aria-hidden="true" className={`${block} center text-[#ffffff]`}>
        <RiImageLine className="size-12" />
      </span>
    );
  }

  const finish = (handler) => (e) => {
    setLoadedSrc(src);
    handler?.(e);
  };

  return (
    <>
      {skeleton && <span aria-hidden="true" data-loaded={loadedSrc === src ? "" : undefined} className={block} />}
      <Image ref={ref} src={src} alt={alt} className={className} onLoad={finish(onLoad)} onError={finish(onError)} {...props} />
    </>
  );
};

export default SkeletonImage;
