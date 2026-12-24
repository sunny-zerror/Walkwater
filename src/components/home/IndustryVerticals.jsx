"use client";
import { useGSAP } from '@gsap/react'
import { RiArrowRightLine } from '@remixicon/react'
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import Button from '../common/Button'
import CustomLink from '../common/CustomLink'
import AutoplayVideo from '../common/AutoplayVideo'
import React, { useRef } from 'react'
gsap.registerPlugin(ScrollTrigger)

const verticalLinks = [
  { label: "Case Studies", href: "/" },
  { label: "Industry & Talent Insights", href: "/" },
  { label: "Sub Sectors of Expertise", href: "/" },
]

const data = [
  {
    id: 1,
    title: "Industrial, Energy & Process",
    desc: "Expertise finds leaders who drive change and ensure growth.",
    video: "/videos/verticals/industry.mp4",
    poster: "/videos/verticals/posters/industry.jpg",
    links: verticalLinks,
    href: "/",
  },
  {
    id: 2,
    title: "Technology & Digital",
    desc: "Finding exceptional talent to accelerate business transformation.",
    video: "/videos/verticals/technology.mp4",
    poster: "/videos/verticals/posters/technology.jpg",
    links: verticalLinks,
    href: "/",
  },
  {
    id: 3,
    title: "Consumer, Retail, Media & Services",
    desc: "Helping brands find leaders who inspire growth and customer loyalty.",
    video: "/videos/verticals/retail.mp4",
    poster: "/videos/verticals/posters/retail.jpg",
    links: verticalLinks,
    href: "/",
  },
  {
    id: 4,
    title: "Pharma, Healthcare & Life Sciences",
    desc: "Helping healthcare businesses build stronger leadership teams.",
    video: "/videos/verticals/pharma.mp4",
    poster: "/videos/verticals/posters/pharma.jpg",
    links: verticalLinks,
    href: "/",
  },
  {
    id: 5,
    title: "Banking, Financial Services & Consulting",
    desc: "Connecting financial organizations with leaders who drive growth and innovation.",
    video: "/videos/verticals/business.mp4",
    poster: "/videos/verticals/posters/business.jpg",
    links: verticalLinks,
    href: "/",
  },
]

// Green arrow badge that slides its arrow through while the row is hovered
const LinkItem = ({ link, linkClassName }) => (
  <li className="group/item flex items-center w-fit gap-x-3">
    <span className="relative size-5 shrink-0 center overflow-hidden rounded-full bg-[#86B039] text-white">
      <RiArrowRightLine size={12} className="transition-transform duration-300 group-hover/item:translate-x-[180%]" />
      <RiArrowRightLine size={12} className="absolute -translate-x-[180%] transition-transform duration-300 group-hover/item:translate-x-0" />
    </span>
    <CustomLink href={link.href} label={link.label} className={linkClassName} />
  </li>
)

const IndustryVerticals = () => {

  const containerRef = useRef()

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const slides = gsap.utils.toArray(".slide");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      slides.forEach((slide, i) => {
        if (i !== 0) {
          tl.to(slide, {
            top: 0,
            ease: "none",
          });
        }

        if (i > 0) {
          tl.to(
            slides[i - 1],
            {
              scale: 0.8,
              ease: "none",
            },
            "<"
          );
        }
      });

      // Hold on the last card, so it has fully landed before the section scrolls away
      tl.to({}, { duration: 0.4 });
    });

    return () => mm.revert();
  }, { scope: containerRef });


  return (
    <div ref={containerRef} className='relative md:h-[400vh] w-full'>
      {/* Desktop: one sticky screen. Top padding clears the fixed header, the bottom matches the side gutter,
          and the stack takes whatever height is left.
          --u is 1rem, but shrinks on short screens (2.3% of the height), so text, gaps and the button always fit */}
      <div className=" container max-sm:px-0! relative w-full md:h-svh! md:[--u:min(1rem,2.3svh)] flex flex-col gap-y-stack md:gap-y-[calc(1.75*var(--u))] pt-section md:pt-[calc(var(--spacing-header)+var(--u))] pb-[calc(var(--spacing-section)/2)] md:pb-[calc(2*var(--u))] mb-[calc(var(--spacing-section)/2)] md:sticky! md:top-0">
        <div className="max-sm:px-4 text-center shrink-0">
          <h2 data-heading-effect data-heading-start="top bottom" className="section-title md:text-[calc(3.5*var(--u))]! w-fit mx-auto text-[#00689F]">Industries We Serve</h2>
        </div>

        {/* DESKTOP STACK */}
        <div data-card className="flex-1 min-h-0 hidden md:block w-full relative overflow-hidden rounded-3xl">
          {data.map((item, i) => (
            <div key={i} style={i === 0 ? undefined : { zIndex: i }} className={` slide ${i === 0 ? "relative" : "absolute inset-x-0 top-full"} h-full p-[calc(2.25*var(--u))] grid grid-cols-2 gap-x-10 lg:gap-x-16 bg-[#F7F8FF] border border-[#00689F20] rounded-3xl`}>
              <div className={`min-h-0 flex flex-col gap-y-[calc(1.25*var(--u))] justify-between ${i % 2 === 0 ? "" : "order-2"}`}>
                <div className="flex flex-col gap-y-[var(--u)]">
                  <h3 className='text-[calc(2.5*var(--u))]! text-[#00689F]'>{item.title}</h3>
                  <p className='text-[calc(1.125*var(--u))] leading-snug text-[#657882]'>{item.desc}</p>
                  <ul className="space-y-[calc(0.6*var(--u))]">
                    {item.links.map((link, j) => (
                      <LinkItem key={j} link={link} linkClassName="text-[#00689F] text-[calc(1.25*var(--u))] leading-normal font-bold hover:underline underline-offset-4" />
                    ))}
                  </ul>
                </div>
                <Button label="Explore More" href={item.href} theme="green" size="lg" />
              </div>
              <div className="h-full min-h-0 relative overflow-hidden rounded-xl bg-[#E8EDF1]">
                <AutoplayVideo poster={item.poster} className="w-full h-full object-cover">
                  <source src={item.video} type="video/mp4" />
                </AutoplayVideo>
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE SWIPER */}
        <div className="md:hidden w-full relative">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-4 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {data.map((item, i) => (
              <div
                key={i}
                data-card
                className="snap-center shrink-0 w-[80vw] h-auto"
              >
                <div className="bg-[#F7F8FF] border border-[#00689F20] rounded-2xl w-full h-full flex flex-col overflow-hidden">
                  <div className="w-full aspect-4/3 relative shrink-0 overflow-hidden bg-[#E8EDF1]">
                    <AutoplayVideo poster={item.poster} className="w-full h-full object-cover">
                      <source src={item.video} type="video/mp4" />
                    </AutoplayVideo>
                  </div>
                  <div className="p-5 flex flex-col gap-y-3 flex-1">
                    <h4 className="text-[#00689F]   ">{item.title}</h4>
                    <p className="text-[#657882]  leading-tight">{item.desc}</p>
                    <ul className="space-y-2">
                      {item.links.map((link, j) => (
                        <LinkItem key={j} link={link} linkClassName="text-[#00689F] font-bold" />
                      ))}
                    </ul>
                    <Button label="Explore More" href={item.href} theme="green" className="mt-auto" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default IndustryVerticals
