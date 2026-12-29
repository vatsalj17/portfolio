import React from 'react';
import { PROFILE } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="flex flex-col gap-5 scroll-mt-12">
      <h2 className="font-mono text-xl md:text-2xl text-ctp-text flex items-center gap-1.5 font-medium">
        <span className="text-accent-primary">~/</span>about
      </h2>
      <div className="flex flex-col gap-4 max-w-[78ch] text-base md:text-lg leading-relaxed text-ctp-subtext0">
        {PROFILE.summaryParagraphs.map((paragraph, index) => (
          <p key={index} className={index === 0 ? 'text-ctp-text' : undefined}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};

export default About;
