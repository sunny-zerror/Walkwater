"use client";
import React, { useCallback, useState } from "react";
import Image from "next/image";
import { RiImageLine } from "@remixicon/react";

// Drop-in for next/image on photos that `fill` their box: a soft shimmer shows until the photo has loaded.
// Without a src it stays a blank placeholder, so a page is ready for a photo that comes later.
const SkeletonImage = ({ src, alt = "", className = "", onLoad, onError, ...props }) => {
  const [loaded, setLoaded] = useState(false);

  // A cached photo can finish before React attaches onLoad
  const ref = useCallback((node) => {
    if (node?.complete && node.naturalWidth) setLoaded(true);
  }, []);

  if (!src) {
    return (
      <span aria-hidden="true" className="absolute inset-0 center bg-placeholder text-[#ffffff]">
        <RiImageLine className="size-12" />
      </span>
    );
  }

  const finish = (handler) => (e) => {
    setLoaded(true);
    handler?.(e);
  };

  return (
    <>
      {!loaded && <span aria-hidden="true" className="skeleton absolute inset-0" />}
      <Image ref={ref} src={src} alt={alt} className={className} onLoad={finish(onLoad)} onError={finish(onError)} {...props} />
    </>
  );
};

export default SkeletonImage;
