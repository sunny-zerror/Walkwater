"use client";
import React, { useEffect, useState } from "react";
import Button from "../common/Button";
import WaveBackground from "../common/WaveBackground";
import { spacingToPx } from "@/utils/spacing";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Mousewheel } from "swiper/modules";
import 'swiper/css';
import CustomLink from "../common/CustomLink";
import ShareButton from "../common/ShareButton";
import SkeletonImage from "../common/SkeletonImage";
import SliderArrows from "../common/SliderArrows";

// insights: the newest articles, passed in by the page
const Insights = ({ insights }) => {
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
    <section className="w-full bg-blue py-section relative overflow-clip">
      <WaveBackground />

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
          {insights.map((insight) => (
            <SwiperSlide key={insight.slug} className="h-auto!">
              <article className="relative h-full bg-[#ffffff] hover:bg-green rounded-2xl p-3 flex flex-col group transition-colors duration-300">
                <div className="relative aspect-867/450 rounded-xl overflow-hidden bg-placeholder">
                  <div className="absolute inset-0">
                    <SkeletonImage
                      data-img-effect
                      src={insight.img}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 85vw"
                      alt={insight.title}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <ShareButton path={`/insights/${insight.slug}`} title={insight.title} compact />
                </div>

                <div className="px-2 pt-4 pb-4">
                  <h3 className="text-[1.5rem]! text-blue group-hover:text-white line-clamp-2 transition-colors duration-300">
                    <CustomLink href={`/insights/${insight.slug}`} className="outline-none after:absolute after:inset-0 after:z-10">{insight.title}</CustomLink>
                  </h3>
                  <p className="mt-2 leading-normal text-body group-hover:text-white/90 line-clamp-2 transition-colors duration-300">
                    {insight.desc}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <SliderArrows swiper={swiper} atStart={edges.start} atEnd={edges.end} />
        </div>

        <div className="w-fit mx-auto">
          <Button label="Explore Insights" href="/insights" theme="transparent" size="lg" className="border-white/50!" />
        </div>
      </div>
    </section>
  );
};

export default Insights;
