import React from "react";
import Button from "../common/Button";

const paragraphs = [
  "In 2011, a team of Executive Search industry leaders realized their collective vision – to rethink hiring practices for an era of unprecedented change.",
  "Changing geo-politics, growing impact of AI and technology and the rise of a whole new way of work, are now challenging traditional notions of jobs, career stability, growth and opportunity.",
  "In this new era of leadership, WalkWater Talent Advisors has emerged as India’s fastest growing and innovative retained executive search and talent advisory firm.",
  "The WalkWater team brings a unique mix of strengths – Intensive Client Partnering, Deep Domain Knowledge and Global Coverage.",
  "Our firm has an expert understanding of the convergence of context, company and talent. A constant focus on values and world class processes, has enabled us to become one of India’s top executive search firms.",
];

const AboutUs = () => (
  <section id="about" className="py-section scroll-mt-header">
    <div className="container h-fit!">
      <div className="max-w-[60rem] mx-auto text-center">
        <h2 data-heading-effect className="section-title w-fit mx-auto text-[#00689F]">
          We are on a mission
        </h2>
        <p data-para-effect className="section-desc mt-4 font-bold! italic text-[#86B039]">
          “To be a world-class Institution and Trusted Partner, fulfilling leadership needs of our clients, globally.”
        </p>
        <div className="mt-6 space-y-3">
          {paragraphs.map((text) => (
            <p key={text} data-para-effect className="section-desc italic text-[#657882]">
              {text}
            </p>
          ))}
        </div>
        <div data-card className="mt-8 w-fit mx-auto">
          <Button label="Know More" href="/about/company" theme="solid" size="lg" />
        </div>
      </div>
    </div>
  </section>
);

export default AboutUs;
