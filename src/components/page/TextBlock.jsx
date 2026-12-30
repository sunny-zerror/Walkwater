import React from "react";

// Centred blue heading with paragraphs under it. `text` is a list of paragraphs (plain text or JSX).
// level: 3 when the block sits under a section that already has its own h2.
const TextBlock = ({ heading, text = [], className = "max-w-[47rem]", level = 2, large = false }) => {
  const Heading = level === 3 ? "h3" : "h2";

  return (
    <div className={`mx-auto text-center ${className}`}>
      {heading && (
        <Heading data-heading-effect="words" className={`page-title w-fit mx-auto text-blue ${text.length ? "mb-4" : ""}`}>{heading}</Heading>
      )}
      <div className="space-y-3">
        {text.map((paragraph, i) => (
          <p key={i} data-para-effect className={large ? "section-desc leading-normal!" : "page-text"}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
};

export default TextBlock;
