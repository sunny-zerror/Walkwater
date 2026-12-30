import CardSlider from "@/components/common/CardSlider";
import CustomLink from "@/components/common/CustomLink";
import JsonLd from "@/components/common/JsonLd";
import ArticleLayout, { SideCard } from "@/components/insights/ArticleLayout";
import CaseStudyCard from "@/components/page/PhotoCard";
import { caseStudySlugs, getCaseStudy, groupPage, relatedCaseStudies } from "@/lib/caseStudies";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => caseStudySlugs.map((slug) => ({ slug }));

const cut = (text, length) => (text.length <= length ? text : `${text.slice(0, length).replace(/\s+\S*$/, "")}…`);

// The role, then the start of the case, in the length search results show. Several cases share a client, so the
// role keeps every description different.
const summaryOf = (study) => {
  const text = study.sections.flatMap((section) => section.blocks.flat())[0];
  const role = cut(study.name, 80);
  return text ? `${role}: ${cut(text, 155 - role.length)}` : role;
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return createMetadata({ title: `Case Study: ${study.name}`, description: summaryOf(study), path: `/case-studies/${slug}`, type: "article", ...(study.img ? { image: study.img } : {}) });
}

const step = (study) => study && { href: `/case-studies/${study.slug}`, title: study.title };

const CaseStudyPage = async ({ params }) => {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const group = groupPage(study.group);
  const related = relatedCaseStudies(study);
  const path = `/case-studies/${slug}`;

  return (
    <>
      <JsonLd data={articleSchema({ title: study.name, description: summaryOf(study), img: study.img, path })} />
      <JsonLd data={breadcrumbSchema([{ label: "Home", path: "/" }, { label: group.label, path: group.href }, { label: study.name, path }])} />

      <ArticleLayout
        crumbs={[{ label: group.label, href: group.href }]}
        title={study.name}
        meta={
          <ul className="flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <li key={tag} className="rounded-lg border border-line bg-tint px-2.5 py-1 text-base text-blue">{tag}</li>
            ))}
          </ul>
        }
        path={path}
        img={study.img}
        imgAlt={study.imgAlt}
        imgFocus={study.imgFocus}
        previous={step(related.at(-1))}
        next={related.length > 1 ? step(related[0]) : null}
        stepLabel="Case Study"
        aside={
          <SideCard heading="More Case Studies">
            <ul className="space-y-4">
              {related.slice(0, 4).map((item) => (
                <li key={item.slug}>
                  <CustomLink href={`/case-studies/${item.slug}`} className="font-bold leading-snug line-clamp-3 underline-offset-4 transition-colors hover:text-blue hover:underline">{item.name}</CustomLink>
                </li>
              ))}
            </ul>
          </SideCard>
        }
        after={related.length > 0 && (
          <>
            <h2 data-heading-effect className="section-title w-fit mx-auto text-center text-blue">Related Case Studies</h2>
            <CardSlider label="Related case studies">
              {related.map((item) => <CaseStudyCard key={item.slug} study={item} />)}
            </CardSlider>
          </>
        )}
      >
        <dl className="mb-8 rounded-2xl border border-line bg-tint p-5 md:p-6 space-y-3 page-text">
          {study.facts.map((fact) => (
            <div key={fact.label} className="md:flex gap-4">
              <dt className="md:w-[7rem] shrink-0 font-bold text-blue">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="article">
          {study.sections.map((section) => (
            <section key={section.heading} className="mt-8! first:mt-0! space-y-3">
              <h2>{section.heading}</h2>
              {section.blocks.map((block, i) =>
                Array.isArray(block)
                  ? <ul key={i}>{block.map((item) => <li key={item}>{item}</li>)}</ul>
                  : <p key={i}>{block}</p>
              )}
            </section>
          ))}
        </div>
      </ArticleLayout>
    </>
  );
};

export default CaseStudyPage;
