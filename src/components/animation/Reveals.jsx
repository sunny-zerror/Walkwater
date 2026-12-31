"use client";
import GlobalImgReveal from "./GlobalImgReveal";
import GlobalCountUp from "./GlobalCountUp";
import HeadingAnimation from "./HeadingAnimation";

// The only scroll reveals: headings fade in letter by letter, some photos fade in, numbers count up.
// SiteLayout remounts this for every page, once its content is in place.
const Reveals = () => (
  <>
    <GlobalImgReveal />
    <HeadingAnimation />
    <GlobalCountUp />
  </>
);

export default Reveals;
