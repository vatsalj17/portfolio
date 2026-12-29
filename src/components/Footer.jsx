/* global __LAST_UPDATED__ */
import React from 'react';
import { PROFILE } from '../data/portfolioData';

const Footer = ({ onOpenTerminal }) => {
  const lastUpdated = typeof __LAST_UPDATED__ === 'string' ? __LAST_UPDATED__ : '';

  return (
    <footer className="flex flex-col gap-5 mt-4 pb-8">
      <div className="divider" aria-hidden="true" />
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-sm text-ctp-overlay1">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          {lastUpdated && (
            <>
              <span>last updated: {lastUpdated}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>{PROFILE.handle}</span>
          <span aria-hidden="true">·</span>
          <a
            href={PROFILE.repoUrl}
            className="link-custom"
            target="_blank"
            rel="noopener noreferrer"
          >
            view source
          </a>
        </div>
        <button
          type="button"
          onClick={onOpenTerminal}
          className="text-ctp-overlay1 hover:text-accent-primary transition-colors cursor-pointer"
        >
          open terminal (`)
        </button>
      </div>
    </footer>
  );
};

export default Footer;
