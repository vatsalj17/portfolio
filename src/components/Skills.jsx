import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

const SkillBadge = ({ children }) => (
  <span className="px-3.5 py-1.5 bg-ctp-mantle border border-ctp-surface0 rounded-md font-mono text-sm text-ctp-subtext0 hover:bg-ctp-surface0 hover:text-ctp-text hover:border-ctp-surface1 transition-colors cursor-default">
    {children}
  </span>
);

const Skills = () => {
  return (
    <section id="skills" className="flex flex-col gap-7 scroll-mt-12">
      <h2 className="font-mono text-xl md:text-2xl text-ctp-text flex items-center gap-1.5 font-medium">
        <span className="text-accent-primary">~/</span>skills
      </h2>
      <div className="grid grid-cols-1 gap-6">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="flex flex-col gap-3">
            <h3 className="font-mono text-sm text-ctp-overlay1 uppercase tracking-wider font-medium">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {group.items.map((skill) => (
                <SkillBadge key={skill}>{skill}</SkillBadge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
