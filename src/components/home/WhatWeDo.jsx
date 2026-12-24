import Image from 'next/image'
import React from 'react'
import CustomLink from '../common/CustomLink'

const services = [
  {
    title: "CEO and Board Searches",
    desc: "The rise of newer sectors and areas which never existed a few years ago, has made the nature of CEO’s role much more unpredictable.",
    img: "/images/homepage/value/ceo_board.jpg",
  },
  {
    title: "Talent Core – Retained executive search for critical leadership roles",
    desc: "Talent Core is WalkWater’s specialized Executive Search offering for Core Leadership Talent of the organization. Every single organization needs the right set of leaders.",
    img: "/images/homepage/value/talent_core.jpg",
  },
  {
    title: "Talent Advisory",
    desc: "Organizations at different stages are seeking information about talent trends, market compensation, competition benchmarking and talent related sector specific data.",
    img: "/images/homepage/value/talent_advisory.jpg",
  },
]

const pill = "flex-1 rounded-full border px-1 py-2 text-center text-sm font-bold whitespace-nowrap transition-colors duration-300"
const outlinePill = `${pill} border-white/50 bg-white/10 text-white hover:bg-[#ffffff] hover:text-[#00689F] hover:border-[#ffffff]`

const WhatWeDo = () => (
  <section className="w-full bg-[#ffffff] py-section">
    <div className="container h-fit! space-y-stack">
      <h2 data-heading-effect className="section-title w-fit mx-auto text-center text-[#00689F]">
        How We Add Value To Your Journey
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-grid">
        {services.map((item) => (
          <article
            key={item.title}
            data-card
            className="group relative isolate overflow-hidden rounded-2xl min-h-[30rem] md:min-h-0 md:aspect-2/3 flex flex-col justify-end p-5 md:p-7 text-white bg-[#0b1620]"
          >
            <div data-card-media className="absolute inset-0 -z-20">
              <Image
                src={item.img}
                alt=""
                fill
                sizes="(min-width: 768px) 32vw, 92vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            {/* Dark wash for legibility; on hover the brand green fades in over it */}
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-black from-10% via-black/65 via-45% to-black/5" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#86B039] from-15% via-[#86B039]/75 via-45% to-black/45 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />

            <h5 className="md:text-[1.5rem]!">{item.title}</h5>
            <p className="mt-3 leading-normal text-white/90">{item.desc}</p>

            <div className="mt-6 pt-5 border-t border-white/25 flex gap-2">
              <CustomLink
                href="/"
                label="Learn More"
                aria-label={`Learn more about ${item.title}`}
                className={`${pill} border-[#86B039] bg-[#86B039] text-white group-hover:bg-[#ffffff] group-hover:border-[#ffffff] group-hover:text-[#00689F] group-focus-within:bg-[#ffffff] group-focus-within:border-[#ffffff] group-focus-within:text-[#00689F]`}
              />
              <CustomLink href="/" label="Case Studies" className={outlinePill} />
              <CustomLink href="/insights" label="Insights" className={outlinePill} />
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default WhatWeDo
