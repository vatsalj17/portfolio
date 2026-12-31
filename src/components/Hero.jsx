import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section className="flex flex-col gap-5">
      <div
        className={`font-mono text-base md:text-lg text-ctp-overlay1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        {PROFILE.name}
      </div>

      <h1
        className={`font-mono text-3xl sm:text-4xl md:text-5xl text-ctp-text leading-[1.2] max-w-[820px] font-bold tracking-tight transition-all duration-700 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        I write C and build stuff to figure out how{' '}
        <span className="text-accent-primary">systems</span>,{' '}
        <span className="text-accent-secondary">binaries</span>, and{' '}
        <span className="text-accent-green">hardware</span> actually work.
      </h1>
    </section>
  );
};

export default Hero;
