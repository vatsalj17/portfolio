import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const TerminalOverlay = lazy(() => import('./components/TerminalOverlay'));

const MouseGlow = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia?.('(pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced || !glowRef.current) return undefined;

    let frameId = null;
    let x = 0;
    let y = 0;

    const handleMouseMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        if (glowRef.current) {
          glowRef.current.style.background = `radial-gradient(700px circle at ${x}px ${y}px, rgba(203, 166, 247, 0.05), transparent 75%)`;
        }
        frameId = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};

const ScrollReveal = ({ children }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () =>
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  useEffect(() => {
    if (isVisible || !ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {children}
    </div>
  );
};

function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== '`') return;
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      setTerminalOpen((prev) => !prev);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-ctp-base text-ctp-text flex justify-center w-full relative overflow-x-clip">
      <MouseGlow />

      <main className="w-full max-w-[1060px] px-6 md:px-10 pt-10 pb-14 md:pt-14 md:pb-16 flex flex-col gap-16 md:gap-20 relative z-10">
        <Hero />
        <ScrollReveal><About /></ScrollReveal>
        <ScrollReveal><Projects /></ScrollReveal>
        <ScrollReveal><Skills /></ScrollReveal>
        <ScrollReveal><Education /></ScrollReveal>
        <ScrollReveal><Contact /></ScrollReveal>
        <Footer onOpenTerminal={() => setTerminalOpen(true)} />
      </main>

      {!terminalOpen && (
        <button
          type="button"
          onClick={() => setTerminalOpen(true)}
          aria-label="Open interactive terminal"
          className="fixed bottom-6 right-6 inline-flex items-center gap-2 font-mono text-sm text-ctp-subtext0 bg-ctp-mantle/90 backdrop-blur border border-ctp-surface0 hover:border-accent-primary/60 hover:text-ctp-text px-4 py-2.5 rounded-full z-20 shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
        >
          <Terminal className="w-4 h-4 text-accent-primary" />
          <span className="hidden sm:inline">
            Press <kbd className="bg-ctp-surface0 px-1.5 py-0.5 rounded text-ctp-text">`</kbd> for terminal
          </span>
          <span className="sm:hidden">terminal</span>
        </button>
      )}

      {terminalOpen && (
        <Suspense fallback={null}>
          <TerminalOverlay onClose={() => setTerminalOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
