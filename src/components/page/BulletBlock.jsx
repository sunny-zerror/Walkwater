import React from "react";

// Centred heading over a left-aligned list with green dots
const BulletBlock = ({ heading, items }) => (
  <div className="max-w-[47rem] mx-auto">
    <h2 data-heading-effect="words" className="page-title mb-5 text-center text-blue md:-mx-20">{heading}</h2>
    <ul data-card className="bullet-list page-text">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

export default BulletBlock;
