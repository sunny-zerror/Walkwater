import React from "react";
import WaveBackground from "@/components/common/WaveBackground";

const stats = [
  { title: "Key clients served", value: 500 },
  { title: "Executive searches completed", value: 1200 },
  { title: "Bespoke talent advisory projects delivered", value: 60 },
  { title: "Countries with international searches completed", value: 10 },
];

const BusinessImpact = () => {
  return (
    <section className="relative overflow-clip bg-blue py-section">
      <WaveBackground />

      <div className="container h-fit! relative z-10 space-y-stack">
        <h2 data-heading-effect className="section-title w-fit mx-auto text-center text-white">
          15 Years of Creating Business Impact
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-grid">
          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-[#ffffff] rounded-2xl px-4 py-8 md:px-10 md:pt-12 md:pb-14 text-center"
            >
              <p data-count-up className="text-4xl md:text-6xl font-bold leading-none text-green">
                {`${item.value}+`}
              </p>
              <p className="mt-4 md:mt-6 leading-snug text-balance text-slate">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessImpact;
