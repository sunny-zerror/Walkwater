import React from "react";
import SkeletonImage from "@/components/common/SkeletonImage";
import WaveBackground from "@/components/common/WaveBackground";

const steps = [
  {
    title: "Deep Engagement",
    img: "/images/about/company/process/deep-engagement-meeting.webp",
    alt: "Two men in suits talking over coffee with a laptop",
    points: [
      "Involvement at early stage",
      "Engage deeply with company leadership and key stakeholders",
      "Ask tough questions",
      "Understand business issues, internal dynamics and then scope challenges",
    ],
  },
  {
    title: "Advisory",
    img: "/images/about/company/process/advisory-chess.webp",
    alt: "Chess pieces on a board during a game",
    points: [
      "Advise leadership on market landscape",
      "Map relevant targets and communicate market knowledge",
      "Give honest and concise feedback",
      "Define what kind of people will fit – understand culture and what drives the client organization",
    ],
  },
  {
    title: "Execute",
    img: "/images/about/company/process/execute-document.webp",
    alt: "Hand with a pen over a printed plan on a clipboard",
    points: [
      "Develop important documents – Position specification documents",
      "Competency matrix, Opportunity Documents, Interview Architect",
      "Create brand recall by proper and stand out communication to relevant job prospects",
      "Map and execute",
    ],
  },
  {
    title: "Closure",
    img: "/images/about/company/process/closure-handshake.webp",
    alt: "Two people in suits shaking hands",
    points: [
      "Advise Top Leadership on interviewing, assessment and communication",
      "Clearly manage candidate expectations",
      "Negotiate and close on offer",
      "Assist in joining",
      "Continuously stay in touch",
    ],
  },
];

const SearchProcess = () => (
  <section className="relative overflow-clip bg-blue py-section text-white">
    <WaveBackground />

    <div className="container h-fit! relative z-10 space-y-stack">
      <h2 data-heading-effect className="section-title w-fit mx-auto text-center">
        Our Executive Search Process
      </h2>

      <ol className="grid grid-cols-1 md:grid-cols-2 gap-grid">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="group relative isolate overflow-hidden rounded-2xl min-h-[24rem] md:min-h-fit md:aspect-16/9 flex flex-col justify-between gap-8 p-5 md:p-7 bg-navy"
          >
            <div className="absolute inset-0 -z-20">
              <SkeletonImage
                data-img-effect
                src={step.img}
                alt={step.alt}
                fill
                sizes="(min-width: 768px) 48vw, 92vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            {/* Dark wash for legibility; on hover the brand green fades in over it */}
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy from-10% via-navy/75 via-55% to-navy/15" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-green from-15% via-green/75 via-55% to-navy/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <span className="w-fit rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-sm font-bold backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#ffffff] group-hover:border-[#ffffff] group-hover:text-blue">
              Step 0{i + 1}
            </span>

            <div>
              <h3 className="text-[1.5rem]!">{step.title}</h3>
              <ul className="mt-4 space-y-1.5">
                {step.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-snug text-white/95">
                    <span className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-green transition-colors duration-300 group-hover:bg-[#ffffff]" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default SearchProcess;
