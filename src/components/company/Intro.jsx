import React from "react";

const Intro = () => (
  <section className="py-section bg-[#ffffff]">
    <div className="container h-fit!">
      <div className="max-w-[60rem] mx-auto text-center">
        <p data-para-effect className="section-desc md:text-[1.5rem]! font-bold! italic text-[#86B039]">
          “Leadership is the capacity to translate vision into reality.”
        </p>
        <div className="mt-6 space-y-3 [&>p]:italic [&>p]:text-[#657882]">
          <p data-para-effect className="section-desc">
            The WalkWater team brings a unique mix of strengths – <strong>Intensive Client Partnering, Deep Domain Knowledge and Global Coverage</strong>; this coupled with a drive to excel, and a constant focus on values, provides an unparalleled experience to our clients.
          </p>
          <p data-para-effect className="section-desc">
            We thrive on fostering long-term partnerships with clients and industry leaders. As a testimony, a large percentage of our business is repeat, and many of our key client relationships are multi-year partnerships.
          </p>
          <p data-para-effect className="section-desc">
            The experience of the WalkWater team translates to a wide network of relationships with CXOs across industry segments, backed by a strong value system. WalkWater takes pride in its experienced founding team, a set of senior Executive Search leaders today, who have grown with the firm.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Intro;
