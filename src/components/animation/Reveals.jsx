"use client";
import GlobalImgReveal from "./GlobalImgReveal";
import HeadingAnimation from "./HeadingAnimation";

// The only scroll reveals: headings fade in letter by letter, some photos fade in. SiteLayout remounts this for every page, once its content is in place.
const Reveals = () => (
  <>
    <GlobalImgReveal />
    <HeadingAnimation />
  </>
);

export default Reveals;
