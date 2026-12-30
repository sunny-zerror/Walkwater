import React from "react";

const tones = {
  solid: "border-blue bg-blue",
  // White ring, for buttons that sit on a blue section
  onBlue: "border-[#ffffff] bg-blue",
};

// The one round icon button of the site: solid blue, green on hover, white with a pale outline when there is
// nothing more to do (a slider at its end).
const RoundButton = ({ label, Icon, tone = "solid", className = "", ...props }) => (
  <button
    type="button"
    aria-label={label}
    className={`size-11 md:size-[2.6rem] shrink-0 rounded-full border text-[#ffffff] center transition-colors duration-300 hover:bg-green hover:border-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green disabled:bg-[#ffffff] disabled:border-sky/60 disabled:text-sky/60 disabled:cursor-default ${tones[tone]} ${className}`}
    {...props}
  >
    <Icon size={22} aria-hidden="true" />
  </button>
);

export default RoundButton;
