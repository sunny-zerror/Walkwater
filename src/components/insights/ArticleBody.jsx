"use client";
import React, { useEffect, useRef } from "react";

// Text of an article (ready-made HTML). Its pictures show the same moving skeleton while they load.
const ArticleBody = ({ html }) => {
  const ref = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    ref.current.querySelectorAll("img").forEach((img) => {
      if (img.complete) return;
      const done = () => img.classList.remove("is-loading");
      img.classList.add("is-loading");
      img.addEventListener("load", done, { once: true, signal: controller.signal });
      img.addEventListener("error", done, { once: true, signal: controller.signal });
    });
    return () => controller.abort();
  }, [html]);

  return <div ref={ref} className="article" dangerouslySetInnerHTML={{ __html: html }} />;
};

export default ArticleBody;
