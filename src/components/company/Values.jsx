import React from "react";
import Image from "next/image";
import ValueIcon from "./ValueIcon";

const values = [
  {
    title: "Passion",
    icon: "grid",
    img: "/images/about/company/values/passion.jpg",
    desc: "We are passionate about our work and our customers – both clients and candidates. Passion is central to our culture and we are constantly driven to be the best in what we do.",
  },
  {
    title: "Commitment",
    icon: "diagonals",
    img: "/images/about/company/values/commitment.jpg",
    desc: "We are accountable always, and committed to deliver consistently at every step. We are customer focused and own the process.",
  },
  {
    title: "Inspirational",
    icon: "arcs",
    img: "/images/about/company/values/inspirational.jpg",
    desc: "Seeking inspiration from life and every interaction and trying to be inspirational is what we strive for. Every interaction can lead to a new beginning.",
  },
  {
    title: "Forward Looking",
    icon: "rings",
    img: "/images/about/company/values/forward_looking.jpg",
    desc: "Our vision is to transform the talent business. We will always think future ahead and how we can constantly do better.",
  },
  {
    title: "Innovative",
    icon: "rays",
    img: "/images/about/company/values/innovative.jpg",
    desc: "We have innovated in our process, our delivery and our engagements. We will continue to disrupt, challenge the status quo and think out of the box.",
  },
  {
    title: "Integrity",
    icon: "dots",
    img: "/images/about/company/values/integrity.jpg",
    desc: "We will always live by the rules in everything we do. Doing the right thing always, is non-negotiable.",
  },
];

const Values = () => (
  <section className="relative overflow-hidden bg-[#00689F] py-section text-white">
    <Image src="/images/homepage/insights/insights_bg.svg" alt="" fill className="object-cover" />

    <div className="container h-fit! relative z-10 space-y-stack">
      <h2 data-heading-effect className="section-title w-fit mx-auto text-center">Our Values</h2>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-grid">
        {values.map((value) => (
          <li
            key={value.title}
            data-card
            tabIndex={0}
            className="group relative isolate overflow-hidden rounded-2xl min-h-[20rem] md:min-h-fit md:aspect-8/7 flex flex-col justify-between gap-8 p-5 md:p-7 bg-[#0b1620] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffffff]"
          >
            <div data-card-media className="absolute inset-0 -z-20">
              <Image
                src={value.img}
                alt=""
                fill
                sizes="(min-width: 768px) 32vw, 92vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 from-5% via-black/35 via-50% to-black/10 [@media(hover:none)]:via-black/65" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#86B039] from-25% via-[#86B039]/70 via-60% to-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />

            <ValueIcon name={value.icon} className="size-12 md:size-14 transition-transform duration-700 ease-out group-hover:rotate-90 motion-reduce:transition-none" />

            <div>
              <h3 className="text-[1.5rem]!">{value.title}</h3>
              {/* Opens on hover or keyboard focus; always open on touch screens */}
              <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out [@media(hover:hover)]:grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <p className="pt-3 leading-normal text-white/95">{value.desc}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Values;
