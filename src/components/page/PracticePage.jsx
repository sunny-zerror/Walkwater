import React from "react";
import PageHero from "@/components/common/PageHero";
import CardSlider from "@/components/common/CardSlider";
import SkeletonImage from "@/components/common/SkeletonImage";
import InsightCard from "@/components/insights/InsightCard";
import TextBlock from "./TextBlock";
import BulletBlock from "./BulletBlock";
import CaseStudyCard, { PhotoTile } from "./PhotoCard";
import IconTile from "./IconTile";
import TabSlider from "./TabSlider";
import ClosingLine from "./ClosingLine";
import { caseStudiesIn } from "@/lib/caseStudies";
import { getInsight, toCard } from "@/lib/insights";

const SectionHeading = ({ children }) => (
  <h2 data-heading-effect="words" className="page-title w-fit mx-auto text-center text-blue">{children}</h2>
);

const cardsOf = (tab) =>
  tab.articles
    ? tab.articles.map((slug) => <InsightCard key={slug} insight={toCard(getInsight(slug))} />)
    : caseStudiesIn(tab.group, tab.sector).map((study) => <CaseStudyCard key={study.slug} study={study} />);

const Block = ({ block }) => (
  <div className="space-y-8 md:space-y-10">
    {block.quote && (
      <blockquote data-card className="max-w-[47rem] mx-auto text-center">
        <p className="section-desc md:text-[1.5rem]! font-bold! italic text-green">“{block.quote.text}”</p>
        <footer className="mt-2 text-slate">{block.quote.by}</footer>
      </blockquote>
    )}
    <TextBlock heading={block.heading} text={block.text} />
    {block.image && (
      <div data-card className="relative max-w-[47rem] mx-auto aspect-842/402 rounded-2xl overflow-hidden bg-placeholder">
        <div data-card-media className="absolute inset-0">
          <SkeletonImage src={block.image.src} alt={block.image.alt} fill sizes="(min-width: 768px) 60vw, 92vw" className="object-cover" />
        </div>
      </div>
    )}
    {block.cards && (
      <div className="max-w-[47rem] mx-auto space-y-6">
        <h2 data-heading-effect="words" className="text-[1.25rem]! text-center text-blue">{block.lead}</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-grid">
          {block.cards.map((card) => <PhotoTile key={card.title} {...card} />)}
        </ul>
      </div>
    )}
  </div>
);

// Every page under /expertise and /industry: banner, text, list of searches, case studies, tiles, closing line.
// The text comes from src/data/expertiseData.js and src/data/industryData.js.
const PracticePage = ({ page, img }) => {
  const lists = page.lists || (page.list ? [page.list] : []);

  return (
    <>
      <PageHero title={page.title} img={img} alt={page.imgAlt} />

      <section className="py-section bg-[#ffffff]">
        <div className="container h-fit! space-y-section">
          <div className="space-y-10 md:space-y-12">
            {page.blocks.map((block, i) => <Block key={i} block={block} />)}
            {lists.map((list) => <BulletBlock key={list.heading} {...list} />)}
          </div>

          {page.cases && (
            <div id="case-studies" className="scroll-mt-28 space-y-6 md:space-y-8">
              <SectionHeading>{page.cases.heading}</SectionHeading>
              {page.cases.tabs.length > 1 ? (
                <TabSlider tabs={page.cases.tabs.map((tab) => ({ id: tab.id, label: tab.label, cards: cardsOf(tab) }))} />
              ) : (
                <CardSlider label={page.cases.heading} className="pt-2">{cardsOf(page.cases.tabs[0])}</CardSlider>
              )}
            </div>
          )}

          {page.tiles && (
            <div id="sub-sectors" className="scroll-mt-28 space-y-8 md:space-y-10">
              <SectionHeading>{page.tiles.heading}</SectionHeading>
              <CardSlider perView={4} label={page.tiles.heading}>
                {page.tiles.items.map((item) => <IconTile key={item.title} {...item} />)}
              </CardSlider>
            </div>
          )}

          <ClosingLine />
        </div>
      </section>
    </>
  );
};

export default PracticePage;
