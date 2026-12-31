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

const TAP_COLORS = ['#cba6f7', '#89b4fa', '#a6e3a1', '#f9e2af', '#f38ba8', '#94e2d5'];

const TouchBurst = () => {
  const layerRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const layer = layerRef.current;
    if (reduced || !layer) return undefined;

    const handlePointerDown = (e) => {
      if (e.pointerType !== 'touch') return;

      while (layer.childElementCount >= 10) {
        layer.firstElementChild?.remove();
      }

      const burst = document.createElement('span');
      burst.className = 'tap-burst';
      burst.style.left = `${e.clientX}px`;
      burst.style.top = `${e.clientY}px`;

      const glow = document.createElement('span');
      glow.className = 'tap-glow';
      burst.appendChild(glow);

      const ring = document.createElement('span');
      ring.className = 'tap-ring';
      burst.appendChild(ring);

      const count = 6;
      const baseAngle = Math.random() * Math.PI * 2;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement('span');
        spark.className = 'tap-spark';
        const angle = baseAngle + (i * Math.PI * 2) / count + (Math.random() - 0.5) * 0.35;
        const dist = 24 + Math.random() * 14;
        spark.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        spark.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
        spark.style.backgroundColor = TAP_COLORS[(i + Math.floor(Math.random() * TAP_COLORS.length)) % TAP_COLORS.length];
        burst.appendChild(spark);
      }

      layer.appendChild(burst);
      window.setTimeout(() => burst.remove(), 600);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      layer.textContent = '';
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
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

const isEditableTarget = (target) =>
  target instanceof HTMLElement &&
  (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

const isMobileOrTouchDevice = () =>
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  Boolean(window.matchMedia?.('(pointer: coarse)').matches);

function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== '`') return;
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      setTerminalOpen((prev) => !prev);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (terminalOpen || isMobileOrTouchDevice()) return undefined;

    let gPending = false;
    let gTimer = null;

    const clearPending = () => {
      gPending = false;
      if (gTimer !== null) {
        window.clearTimeout(gTimer);
        gTimer = null;
      }
    };

    const handleVimKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isEditableTarget(e.target)) return;

      if (e.key === 'Escape') {
        clearPending();
        return;
      }

      if (e.key === 'g') {
        if (gPending) {
          clearPending();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          gPending = true;
          gTimer = window.setTimeout(clearPending, 600);
        }
        return;
      }

      clearPending();

      if (e.key === 'G') {
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      } else if (e.key === 'j') {
        window.scrollBy({ top: 100, behavior: 'instant' });
      } else if (e.key === 'k') {
        window.scrollBy({ top: -100, behavior: 'instant' });
      } else if (e.key === 'd') {
        window.scrollBy({ top: Math.round(window.innerHeight * 0.5), behavior: 'smooth' });
      } else if (e.key === 'u') {
        window.scrollBy({ top: -Math.round(window.innerHeight * 0.5), behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', handleVimKey);
    return () => {
      clearPending();
      window.removeEventListener('keydown', handleVimKey);
    };
  }, [terminalOpen]);

  return (
    <div className="min-h-screen bg-ctp-base text-ctp-text flex justify-center w-full relative overflow-x-clip">
      <MouseGlow />
      <TouchBurst />

      <main className="w-full max-w-[1060px] px-6 md:px-10 pt-10 pb-14 md:pt-14 md:pb-16 flex flex-col gap-16 md:gap-20 relative z-10">
        <Hero />
        <ScrollReveal><About /></ScrollReveal>
        <ScrollReveal><Projects /></ScrollReveal>
        <ScrollReveal><Skills /></ScrollReveal>
        <ScrollReveal><Education /></ScrollReveal>
        <ScrollReveal><Contact /></ScrollReveal>
        <Footer />
      </main>

      {!terminalOpen && (
        <button
          type="button"
          onClick={() => setTerminalOpen(true)}
          aria-label="Open interactive terminal"
          className="touch-only-terminal-btn fixed bottom-6 right-6 w-12 h-12 items-center justify-center bg-ctp-mantle/90 backdrop-blur border border-ctp-surface0 hover:border-accent-primary/60 text-accent-primary rounded-full z-20 shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
        >
          <Terminal className="w-5 h-5" />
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
