"use client";
import { useLayoutEffect } from "react";
import { announcePage } from "@/utils/pageReady";

// Every page renders this once (through PageHero, ArticleLayout or the home Hero): it tells SiteLayout that the
// page is in place, so its scroll reveals can be set up before the first paint.
const PageReady = () => {
  useLayoutEffect(announcePage, []);
  return null;
};

export default PageReady;
