"use client";
import { useGSAP } from '@gsap/react'
import { RiArrowRightLine } from '@remixicon/react'
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import Button from '../common/Button'
import CustomLink from '../common/CustomLink'
import AutoplayVideo from '../common/AutoplayVideo'
import SkeletonImage from "../common/SkeletonImage";
import React, { useRef } from 'react'
gsap.registerPlugin(ScrollTrigger)

// The three links on each card open the matching part of that industry's page
const linksFor = (href, hasCaseStudies = true) => [
  ...(hasCaseStudies ? [
    { label: "Case Studies", href: `${href}#case-studies` },
    { label: "Industry & Talent Insights", href: `${href}#talent-insights` },
  ] : [
    { label: "Industry & Talent Insights", href: "/insights/category/bfsi" },
  ]),
  { label: "Sub Sectors of Expertise", href: `${href}#sub-sectors` },
]

const data = [
  {
    id: 1,
    title: "Industrial, Energy & Process",
    desc: "Expertise finds leaders who drive change and ensure growth.",
    video: "/videos/verticals/industry.mp4",
    poster: "/videos/verticals/posters/industry.jpg",
    links: linksFor("/industry/industrial-energy-process"),
    href: "/industry/industrial-energy-process",
  },
  {
    id: 2,
    title: "Technology & Digital",
    desc: "Finding exceptional talent to accelerate business transformation.",
    video: "/videos/verticals/technology.mp4",
    poster: "/videos/verticals/posters/technology.jpg",
    links: linksFor("/industry/technology-digital"),
    href: "/industry/technology-digital",
  },
  {
    id: 3,
    title: "Consumer, Retail, Media & Services",
    desc: "Helping brands find leaders who inspire growth and customer loyalty.",
    video: "/videos/verticals/retail.mp4",
    poster: "/videos/verticals/posters/retail.jpg",
    links: linksFor("/industry/consumer-retail-media"),
    href: "/industry/consumer-retail-media",
  },
  {
    id: 4,
    title: "Pharma, Healthcare & Life Sciences",
    desc: "Helping healthcare businesses build stronger leadership teams.",
    video: "/videos/verticals/pharma.mp4",
    poster: "/videos/verticals/posters/pharma.jpg",
    links: linksFor("/industry/pharma-healthcare"),
    href: "/industry/pharma-healthcare",
  },
  {
    id: 5,
    title: "Banking, Financial Services & Consulting",
    desc: "Connecting financial organizations with leaders who drive growth and innovation.",
    video: "/videos/verticals/business.mp4",
    poster: "/videos/verticals/posters/business.jpg",
    links: linksFor("/industry/banking-financial-services", false),
    href: "/industry/banking-financial-services",
  },
]

// Green arrow badge that slides its arrow through while the row is hovered
const LinkItem = ({ link, linkClassName }) => (
  <li className="group/item flex items-center w-fit gap-x-3">
    <span className="relative size-5 shrink-0 center overflow-hidden rounded-full bg-green text-white">
      <RiArrowRightLine size={12} className="transition-transform duration-300 group-hover/item:translate-x-[180%]" />
      <RiArrowRightLine size={12} className="absolute -translate-x-[180%] transition-transform duration-300 group-hover/item:translate-x-0" />
    </span>
    <CustomLink href={link.href} label={link.label} className={linkClassName} />
  </li>
)

const IndustryVerticals = () => {

  const containerRef = useRef()

  // The stacking itself is plain position: sticky. This only shrinks each card while the next one slides over it
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      gsap.utils.toArray(".slide").slice(0, -1).forEach((slide) => tl.to(slide, { scale: 0.8 }));
    });

    return () => mm.revert();
  }, { scope: containerRef });


  return (
    // Desktop: the heading and the cards share one grid cell and stick on their own. The section ends right under
    // the last card, so everything lets go together the moment that card lands, with no empty scroll after it.
    // --u is 1rem, but shrinks on short screens (2.3% of the height), so text, gaps and the button always fit.
    // --card-top is where cards stick: below the fixed header and the heading. --card-h fills the screen from there
    <div
      ref={containerRef}
      className='relative w-full mb-[calc(var(--spacing-section)/2)] max-md:pt-section max-md:pb-[calc(var(--spacing-section)/2)] md:grid md:[--u:min(1rem,2.3svh)] md:[--card-top:calc(var(--spacing-header)+6.6*var(--u))] md:[--card-h:calc(100svh-var(--card-top)-2*var(--u))]'
    >
      <div className="container max-md:h-fit! md:h-svh! max-md:mb-stack md:col-start-1 md:row-start-1 md:sticky! md:top-0 md:pt-[calc(var(--spacing-header)+var(--u))] text-center">
        <h2 data-heading-effect data-heading-start="top bottom" className="section-title md:text-[calc(3.5*var(--u))]! w-fit mx-auto text-blue">Industries We Serve</h2>
      </div>

      {/* DESKTOP STACK */}
      <div className="container h-fit! hidden md:block md:col-start-1 md:row-start-1 pt-(--card-top) pb-[calc(2*var(--u))]">
        <div className="flex flex-col gap-y-[calc(2*var(--u))]">
          {data.map((item, i) => (
            <div key={i} className="slide sticky top-(--card-top) h-(--card-h) p-[calc(2.25*var(--u))] grid grid-cols-2 gap-x-10 lg:gap-x-16 bg-tint border border-line rounded-3xl">
              <div className={`min-h-0 flex flex-col gap-y-[calc(1.25*var(--u))] justify-between ${i % 2 === 0 ? "" : "order-2"}`}>
                <div className="flex flex-col gap-y-[var(--u)]">
                  <h3 className='text-[calc(2.5*var(--u))]! text-blue'>{item.title}</h3>
                  <p className='text-[calc(1.125*var(--u))] leading-snug text-body'>{item.desc}</p>
                  <ul className="space-y-[calc(0.6*var(--u))]">
                    {item.links.map((link, j) => (
                      <LinkItem key={j} link={link} linkClassName="text-blue text-[calc(1.25*var(--u))] leading-normal font-bold transition-colors hover:text-green hover:underline underline-offset-4" />
                    ))}
                  </ul>
                </div>
                <Button label="Explore More" ariaLabel={`Explore more: ${item.title}`} href={item.href} theme="green" size="lg" />
              </div>
              <div className="h-full min-h-0 relative overflow-hidden rounded-xl bg-placeholder">
                <SkeletonImage src={item.poster} fill sizes="45vw" className="object-cover" />
                <AutoplayVideo lazy className="absolute inset-0 w-full h-full object-cover">
                  <source src={item.video} type="video/mp4" />
                </AutoplayVideo>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MOBILE SWIPER */}
      <div className="md:hidden w-full relative">
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-4 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {data.map((item, i) => (
            <div
              key={i}
              className="snap-center shrink-0 w-[80vw] h-auto"
            >
              <div className="bg-tint border border-line rounded-2xl w-full h-full flex flex-col overflow-hidden">
                <div className="w-full aspect-4/3 relative shrink-0 overflow-hidden bg-placeholder">
                  <SkeletonImage src={item.poster} fill sizes="80vw" className="object-cover" />
                  <AutoplayVideo lazy className="absolute inset-0 w-full h-full object-cover">
                    <source src={item.video} type="video/mp4" />
                  </AutoplayVideo>
                </div>
                <div className="p-5 flex flex-col gap-y-3 flex-1">
                  <h3 className="h4 text-blue">{item.title}</h3>
                  <p className="text-body  leading-tight">{item.desc}</p>
                  <ul className="space-y-2">
                    {item.links.map((link, j) => (
                      <LinkItem key={j} link={link} linkClassName="text-blue font-bold" />
                    ))}
                  </ul>
                  <Button label="Explore More" ariaLabel={`Explore more: ${item.title}`} href={item.href} theme="green" className="mt-auto" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default IndustryVerticals
