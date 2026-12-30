import React from "react";
import { RiArrowRightLine } from "@remixicon/react";
import CustomLink from "@/components/common/CustomLink";
import PageReady from "@/components/common/PageReady";
import ShareButton from "@/components/common/ShareButton";
import SkeletonImage from "@/components/common/SkeletonImage";
import WaveBackground from "@/components/common/WaveBackground";

export const SideCard = ({ heading, children }) => (
  <section className="rounded-3xl border border-line bg-tint p-6 md:p-7">
    <h2 className="text-[1.25rem]! text-blue pb-5 mb-5 border-b border-mist">{heading}</h2>
    {children}
  </section>
);

const ContactCard = () => (
  <section className="relative overflow-clip rounded-3xl bg-blue p-6 md:p-7 text-[#ffffff]">
    <WaveBackground />
    <div className="relative z-10">
      <h2 className="text-[1.5rem]!">Seeking Leadership Talent?</h2>
      <p className="mt-5 leading-normal">Connect with our executive search experts to find leaders who drive lasting business success.</p>
      <CustomLink href="/contact" className="mt-5 block rounded-full border border-green bg-green py-2.5 text-center text-base font-bold transition-colors duration-300 hover:bg-[#ffffff] hover:border-[#ffffff] hover:text-blue">
        Partner with us
      </CustomLink>
    </div>
  </section>
);

const StepLink = ({ to, label, solid }) =>
  to ? (
    <CustomLink
      href={to.href}
      aria-label={`${label}: ${to.title}`}
      className={`rounded-full border px-5 py-2.5 text-base font-bold transition-colors duration-300 ${solid ? "ml-auto border-blue bg-blue text-[#ffffff] hover:bg-green hover:border-green" : "border-line text-slate hover:border-blue hover:text-blue"}`}
    >
      {label}
    </CustomLink>
  ) : null;

// Reading page without a banner, for insights and case studies.
// crumbs: links before the title. previous / next: { href, title }. aside: cards beside the text.
const ArticleLayout = ({ crumbs, title, meta, path, img, imgAlt, imgFocus, previous, next, stepLabel, aside, children, after }) => (
  <div className="bg-[#ffffff] pt-header">
    <PageReady />
    <div className="container h-fit! py-8 md:py-10">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2.5 text-base font-bold text-blue">
          {crumbs.map((crumb) => (
            <li key={crumb.href} className="flex items-center gap-2.5 shrink-0">
              <CustomLink href={crumb.href} className="transition-colors hover:text-green">{crumb.label}</CustomLink>
              <RiArrowRightLine size={16} aria-hidden="true" />
            </li>
          ))}
          <li aria-current="page" className="min-w-0 truncate text-green">{title}</li>
        </ol>
      </nav>

      {img && (
        <div className="relative mt-6 aspect-3/2 md:aspect-2/1 rounded-3xl overflow-hidden bg-placeholder">
          <SkeletonImage src={img} alt={imgAlt || title} fill priority fetchPriority="high" sizes="92vw" className="object-cover" style={{ objectPosition: imgFocus }} />
        </div>
      )}

      <header className="mt-8 md:mt-10 pb-7 border-b border-line flex flex-wrap md:flex-nowrap items-center justify-between gap-5">
        <div>
          <h1 className={`text-blue text-balance ${title.length > 45 ? "text-[1.75rem]! md:text-[2.75rem]!" : ""}`}>{title}</h1>
          {meta && <div className="mt-3 text-slate">{meta}</div>}
        </div>
        <ShareButton path={path} title={title} />
      </header>

      <div className="mt-8 md:mt-10 grid md:grid-cols-[minmax(0,645fr)_minmax(0,284fr)] gap-10 md:gap-[3.5rem] items-start">
        <div>
          {children}
          {(previous || next) && (
            <nav aria-label="More to read" className="mt-10 pt-8 border-t border-line flex items-center justify-between gap-4">
              <StepLink to={previous} label={`Previous ${stepLabel}`} />
              <StepLink to={next} label={`Next ${stepLabel}`} solid />
            </nav>
          )}
        </div>
        <aside className="space-y-6 md:space-y-8">
          {aside}
          <ContactCard />
        </aside>
      </div>
    </div>
    {after && <div className="container h-fit! py-section pt-10! space-y-stack">{after}</div>}
  </div>
);

export default ArticleLayout;
