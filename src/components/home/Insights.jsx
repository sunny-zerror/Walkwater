"use client";
import { RiShareLine } from "@remixicon/react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Button from "../common/Button";
import { spacingToPx } from "@/utils/spacing";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Mousewheel } from "swiper/modules";
import 'swiper/css';
import SliderArrows from "../common/SliderArrows";
import { insightsData } from "@/data/insightsData";

const latestInsights = insightsData.slice(0, 8);

const Insights = () => {
  // Card gap follows the --spacing-grid token; the root font size scales with the viewport
  const [gap, setGap] = useState(16);
  const [swiper, setSwiper] = useState(null);
  // Arrows dim at either end of the track
  const [edges, setEdges] = useState({ start: true, end: false });
  const updateEdges = (s) => setEdges({ start: s.isBeginning, end: s.isEnd });

  useEffect(() => {
    const updateGap = () => setGap(spacingToPx("--spacing-grid"));
    updateGap();
    window.addEventListener("resize", updateGap);
    return () => window.removeEventListener("resize", updateGap);
  }, []);

  return (
    <section className="w-full bg-[#00689F] py-section relative overflow-hidden">
      <Image
        src="/images/homepage/insights/insights_bg.svg"
        alt=""
        fill
        className="object-cover"
      />

      <div className="container h-fit! relative z-10 space-y-stack">
        <h2 data-heading-effect className="section-title w-fit mx-auto text-white">
          Latest Insights
        </h2>

        {/* The track runs past the container, so the next card peeks in at the page edge */}
        <div className="relative">
        <Swiper
          onSwiper={(s) => { setSwiper(s); updateEdges(s); }}
          onProgress={updateEdges}
          onResize={updateEdges}
          modules={[Mousewheel, Keyboard]}
          mousewheel={{ forceToAxis: true, thresholdDelta: 20 }}
          keyboard={{ enabled: true, onlyInViewport: true }}
          grabCursor
          speed={700}
          spaceBetween={gap}
          slidesPerView={1.15}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.05 },
          }}
          className="overflow-visible!"
        >
          {latestInsights.map((insight) => (
            <SwiperSlide key={insight.id} className="h-auto!">
              <div data-card className="h-full bg-[#ffffff] hover:bg-[#86B039] rounded-2xl p-3 flex flex-col group transition-colors duration-300">
                <div className="relative aspect-867/450 rounded-xl overflow-hidden bg-[#e2e8f0]">
                  <div data-card-media className="absolute inset-0">
                    <Image
                      src={insight.img}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 85vw"
                      alt=""
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="absolute top-3 right-3 size-9 bg-[#ffffff] hover:bg-[#00689F] hover:text-[#ffffff] rounded-lg center text-[#00689F] transition-colors z-10">
                    <RiShareLine size={18} />
                  </div>
                </div>

                <div className="px-2 pt-4 pb-4">
                  <h6 className="text-[1.5rem]! text-[#00689F] group-hover:text-white line-clamp-2 transition-colors duration-300">
                    {insight.title}
                  </h6>
                  <p className="mt-2 leading-normal text-[#657882] group-hover:text-white/90 line-clamp-2 transition-colors duration-300">
                    {insight.desc}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <SliderArrows swiper={swiper} atStart={edges.start} atEnd={edges.end} />
        </div>

        <div data-card className="w-fit mx-auto">
          <Button label="Explore Insights" href="/insights" theme="transparent" size="lg" className="border-white/50!" />
        </div>
      </div>
    </section>
  );
};

export default Insights;
