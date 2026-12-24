import React from "react";
import Image from "next/image";
import { RiGlobalLine, RiPaletteLine } from "@remixicon/react";
import ValueIcon from "./ValueIcon";

const colours = [
  { name: "Blue", desc: "Blue signifies depth of our offerings and expertise. It also signifies professionalism, honesty and trustworthiness of our team." },
  { name: "Green", desc: "Green stands for freshness of our approach, growth and prosperity of our clients, candidates and team." },
  { name: "Grey", desc: "Grey is a neutral and balanced colour. It signifies our quest to provide the right balance of speed, quality and cost in our services." },
];

const Card = ({ title, icon, children }) => (
  <article data-card className="flex flex-col rounded-2xl border border-[#00689F15] bg-[#F7F8FF] p-5 md:p-7 leading-relaxed text-[#657882]">
    <div className="flex items-center gap-x-4">
      <span className="size-13 shrink-0 center rounded-xl bg-[#86B039] text-[#ffffff]">{icon}</span>
      <h3 className="text-[1.5rem]! text-[#00689F]">{title}</h3>
    </div>
    {children}
  </article>
);

const BrandEssence = () => (
  <section className="py-section bg-[#ffffff]">
    <div className="container h-fit!">
      <div className="text-center">
        <h2 data-heading-effect className="section-title w-fit mx-auto text-[#00689F]">
          Our Brand Essence & Logo
        </h2>
        <p data-para-effect className="section-desc mt-4 font-bold! italic text-[#86B039]">
          The design of our logo captures the essence of WalkWater brand and values
        </p>
        <div data-card className="mt-8 w-40 md:w-48 mx-auto">
          <Image src="/images/about/company/logo_mark.webp" alt="WalkWater logo mark" width={600} height={440} sizes="12rem" className="w-full h-auto rounded-xl" />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-grid">
        <Card title="The Colours" icon={<RiPaletteLine size={24} aria-hidden="true" />}>
          <dl className="mt-6 space-y-4">
            {colours.map((colour) => (
              <div key={colour.name}>
                <dt className="text-[1.25rem] font-bold text-[#00689F]">{colour.name}</dt>
                <dd className="mt-1">{colour.desc}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card title="The Concentric Circles" icon={<ValueIcon name="rings" className="size-6" />}>
          <svg viewBox="0 0 180 134" fill="none" stroke="#86B039" aria-hidden="true" className="my-8 md:my-auto w-[75%] mx-auto">
            {[[26, 22], [46, 35], [67, 50], [89, 66]].map(([rx, ry], i) => (
              <ellipse key={rx} cx="90" cy="67" rx={rx} ry={ry} className="animate-ripple motion-reduce:animate-none" style={{ animationDelay: `${i * 0.35}s` }} />
            ))}
          </svg>
          <div className="space-y-3">
            <p>The concentric circles signify our multiple offerings to our clients.</p>
            <p>WalkWater will constantly move forward and focus on client centricity.</p>
          </div>
        </Card>

        <Card title="The Baseline" icon={<RiGlobalLine size={24} aria-hidden="true" />}>
          <div className="mt-6 space-y-4">
            <p>Walking on Water has multiple religious and mythological connotations associated with performing miracles.</p>
            <p>The name “WalkWater” signifies our quest to provide a “Walk on Water” experience to our clients. The baseline reaffirms this intent.</p>
          </div>
        </Card>
      </div>
    </div>
  </section>
);

export default BrandEssence;
