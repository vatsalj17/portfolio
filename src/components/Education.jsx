import React from 'react';
import { EDUCATION } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="flex flex-col gap-5 scroll-mt-12">
      <h2 className="font-mono text-xl md:text-2xl text-ctp-text flex items-center gap-1.5 font-medium">
        <span className="text-accent-primary">~/</span>education
      </h2>
      <div className="flex flex-col gap-2 border-l-2 border-ctp-surface0 pl-5">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
          <h3 className="font-mono text-ctp-text text-lg md:text-xl font-medium">
            <a
              href={EDUCATION.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-inherit no-underline"
            >
              {EDUCATION.institution}
            </a>
          </h3>
          <span className="font-mono text-sm text-ctp-overlay1 shrink-0">
            {EDUCATION.period}
          </span>
        </div>
        <p className="text-base text-accent-primary">
          <a
            href={EDUCATION.degreeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-inherit no-underline"
          >
            {EDUCATION.degree}
          </a>
        </p>
        <p className="font-mono text-sm text-ctp-overlay1">
          <a
            href={EDUCATION.locationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-inherit no-underline"
          >
            {EDUCATION.location}
          </a>
        </p>
        <p className="text-sm md:text-base text-ctp-subtext0 mt-2 leading-relaxed">
          <span className="text-ctp-text">Coursework:</span> {EDUCATION.coursework}
        </p>
      </div>
    </section>
  );
};

export default Education;
