"use client";
import GlobalImgReveal from "./GlobalImgReveal";
import GlobalParaReveal from "./GlobalParaReveal";
import GlobalCardReveal from "./GlobalCardReveal";
import HeadingAnimation from "./HeadingAnimation";

// All scroll reveals together. SiteLayout remounts this for every page, once its content is in place.
const Reveals = () => (
  <>
    <GlobalImgReveal />
    <GlobalParaReveal />
    <HeadingAnimation />
    <GlobalCardReveal />
  </>
);

export default Reveals;
