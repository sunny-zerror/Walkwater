import React from "react";

// Facts about the page for search engines (built in src/lib/schema.js)
const JsonLd = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

export default JsonLd;
