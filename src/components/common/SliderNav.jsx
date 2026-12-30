import React from "react";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import RoundButton from "./RoundButton";

// Previous / next buttons of a card slider. Phones have none: cards are swiped there
const SliderNav = ({ onPrev, onNext, atStart, atEnd, className = "" }) => (
  <div className={`hidden md:flex items-center gap-3 ${className}`}>
    <RoundButton label="Previous" Icon={RiArrowLeftSLine} onClick={onPrev} disabled={atStart} />
    <RoundButton label="Next" Icon={RiArrowRightSLine} onClick={onNext} disabled={atEnd} />
  </div>
);

export default SliderNav;
