import React, { Fragment } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

const Skills = () => {
  return (
    <section id="skills" className="flex flex-col gap-6 scroll-mt-12">
      <h2 className="font-mono text-xl md:text-2xl text-ctp-text flex items-center gap-1.5 font-medium">
        <span className="text-accent-primary">~/</span>skills
      </h2>

      <dl className="divide-y divide-ctp-surface0/60 border-y border-ctp-surface0/60 font-mono text-sm md:text-base">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.title}
            className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 py-4"
          >
            <dt className="sm:w-64 shrink-0 text-ctp-overlay1 text-xs md:text-sm uppercase tracking-wider">
              {group.title}
            </dt>
            <dd className="text-ctp-text leading-relaxed">
              {group.items.map((skill, index) => (
                <Fragment key={skill.name}>
                  <a
                    href={skill.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline hover:text-accent-primary transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                  >
                    {skill.name}
                  </a>
                  {index < group.items.length - 1 && (
                    <span className="text-ctp-overlay1" aria-hidden="true">, </span>
                  )}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Skills;
