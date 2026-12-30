import React from "react";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import RoundButton from "./RoundButton";

// Previous / next buttons centred on a Swiper's edges. Place inside a `relative` wrapper around the Swiper.
// Phones have none: cards are swiped there.
const SliderArrows = ({ swiper, atStart, atEnd }) => (
  <div className="pointer-events-none absolute inset-y-0 -inset-x-6 z-20 hidden md:flex items-center justify-between">
    <RoundButton tone="onBlue" className="pointer-events-auto" label="Previous" Icon={RiArrowLeftSLine} onClick={() => swiper?.slidePrev()} disabled={atStart} />
    <RoundButton tone="onBlue" className="pointer-events-auto" label="Next" Icon={RiArrowRightSLine} onClick={() => swiper?.slideNext()} disabled={atEnd} />
  </div>
);

export default SliderArrows;
