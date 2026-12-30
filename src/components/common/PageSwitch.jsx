"use client";
import React, { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { ArticleSkeleton, HeroPageSkeleton, HomeSkeleton, InsightsSkeleton } from "@/components/skeleton/Skeletons";

const skeletonFor = (pathname) => {
  if (pathname === "/") return <HomeSkeleton />;
  if (/^\/insights(\/category\/|$)/.test(pathname)) return <InsightsSkeleton />;
  if (/^\/(insights|case-studies)\//.test(pathname)) return <ArticleSkeleton />;
  return <HeroPageSkeleton />;
};

// Shows a skeleton shaped like the next page while that page is still on its way.
// This stands in for loading.jsx files: those also put the skeleton in front of the very first page, which already
// arrives finished, and hold its main photo back. So the first page is left as it is and only page changes get one.
const PageSwitch = ({ children }) => {
  const pathname = usePathname();
  const [firstPath] = useState(pathname);
  const [hasMoved, setHasMoved] = useState(false);
  if (!hasMoved && pathname !== firstPath) setHasMoved(true);

  if (!hasMoved) return children;
  // A new key per page: React only shows the skeleton of a boundary that is new
  return <Suspense key={pathname} fallback={skeletonFor(pathname)}>{children}</Suspense>;
};

export default PageSwitch;
