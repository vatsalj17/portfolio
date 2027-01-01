import React, { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const isAndroidDevice = () =>
  typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);

const CARD_CLASSES =
  'group flex flex-col h-full border border-ctp-surface0 bg-ctp-base hover:bg-ctp-mantle hover:border-accent-primary/80 p-6 relative rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary';

const CardBody = ({ project }) => (
  <div>
    <div className="flex justify-between items-start gap-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-mono text-ctp-text text-lg md:text-xl group-hover:text-accent-primary transition-colors font-bold truncate">
            {project.title}
          </h3>
          <ExternalLink className="w-4 h-4 text-ctp-overlay1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
        </div>
        <p className="font-mono text-xs md:text-sm text-ctp-overlay1 mt-1">{project.subtitle}</p>
      </div>
      <span className="font-mono text-xs text-accent-secondary bg-accent-secondary/10 px-2.5 py-1 rounded-full border border-accent-secondary/20 shrink-0">
        {project.tag}
      </span>
    </div>

    <p className="text-sm md:text-base text-ctp-subtext0 leading-relaxed mt-4 group-hover:text-ctp-text transition-colors">
      {project.desc}
    </p>
  </div>
);

const ProjectCard = ({ project, collapsibleDetail }) => {
  const [detailOpen, setDetailOpen] = useState(false);

  if (!collapsibleDetail) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={CARD_CLASSES}
      >
        <CardBody project={project} />
        <div className="mt-auto pt-5">
          <div className="bg-ctp-crust/60 p-3.5 rounded-md border border-ctp-surface0/60">
            <p className="text-xs md:text-sm leading-relaxed text-ctp-subtext0">
              <span className="text-accent-yellow">{project.detailLabel}:</span>{' '}
              {project.detail}
            </p>
          </div>
        </div>
      </a>
    );
  }

  return (
    <article className={CARD_CLASSES}>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
      >
        <CardBody project={project} />
      </a>
      <div className="mt-auto pt-5">
        <div className="bg-ctp-crust/60 rounded-md border border-ctp-surface0/60">
          <button
            type="button"
            onClick={() => setDetailOpen((prev) => !prev)}
            aria-expanded={detailOpen}
            aria-controls={`detail-${project.id}`}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs md:text-sm font-normal cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
          >
            <span className="text-accent-yellow">{project.detailLabel}</span>
            <ChevronDown
              className={`w-4 h-4 shrink-0 text-ctp-overlay1 transition-transform duration-200 ${
                detailOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            id={`detail-${project.id}`}
            className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              detailOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 invisible'
            }`}
          >
            <div className="overflow-hidden min-h-0">
              <p className="px-3.5 pb-3.5 text-xs md:text-sm leading-relaxed text-ctp-subtext0">
                {project.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const [showMore, setShowMore] = useState(false);
  const [isAndroid] = useState(isAndroidDevice);
  const featured = PROJECTS.filter((p) => p.featured);
  const more = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="flex flex-col gap-7 scroll-mt-12">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-mono text-xl md:text-2xl text-ctp-text flex items-center gap-1.5 font-medium">
          <span className="text-accent-primary">~/</span>projects
        </h2>
        <span className="font-mono text-sm text-ctp-overlay1">
          {PROJECTS.length} selected
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} collapsibleDetail={isAndroid} />
        ))}
      </div>

      <div className="flex flex-col pt-2">
        <button
          type="button"
          onClick={() => setShowMore((prev) => !prev)}
          aria-expanded={showMore}
          aria-controls="more-projects-grid"
          className="group w-fit inline-flex items-center gap-2 font-mono text-sm text-ctp-overlay1 hover:text-ctp-text uppercase tracking-wider font-medium transition-colors cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
        >
          <span>More Projects ({more.length})</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              showMore ? 'rotate-180 text-accent-primary' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <div
          id="more-projects-grid"
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            showMore ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 invisible'
          }`}
        >
          <div className="overflow-hidden min-h-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 pb-1 px-0.5">
              {more.map((project) => (
                <ProjectCard key={project.id} project={project} collapsibleDetail={isAndroid} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
