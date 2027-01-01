import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import {
  FLAVORS,
  applyTheme,
  cycleAccent,
  cycleFlavor,
  getSavedTheme,
  hexToRgb,
  resetTheme,
} from './data/theme';

const TerminalOverlay = lazy(() => import('./components/TerminalOverlay'));

const GLOW_SIZE = 920;

const drawGlowSprite = (canvas, flavorName, accentName) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const flavor = FLAVORS[flavorName] || FLAVORS.mocha;
  const base = hexToRgb(flavor.base);
  const tint = hexToRgb(flavor[accentName] || flavor.mauve);
  const half = GLOW_SIZE / 2;
  const image = ctx.createImageData(GLOW_SIZE, GLOW_SIZE);
  const data = image.data;
  const peakAlpha = flavor.dark ? 0.032 : 0.055;
  const edge = Math.exp(-4.0);

  for (let y = 0; y < GLOW_SIZE; y++) {
    const dy = (y + 0.5 - half) / half;
    for (let x = 0; x < GLOW_SIZE; x++) {
      const dx = (x + 0.5 - half) / half;
      const d2 = dx * dx + dy * dy;
      const idx = (y * GLOW_SIZE + x) * 4;
      if (d2 >= 1) continue;

      // Smooth Gaussian falloff with TPDF dithering to eliminate 8-bit rings.
      const k = Math.max(0, (Math.exp(-4.0 * d2) - edge) / (1 - edge));
      const a = k * peakAlpha;
      for (let c = 0; c < 3; c++) {
        const dither = Math.random() - Math.random();
        const val = Math.round(base[c] + (tint[c] - base[c]) * a + dither);
        data[idx + c] = val < 0 ? 0 : val > 255 ? 255 : val;
      }
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
};

const MouseGlow = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia?.('(pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canHover || reduced || !canvas) return undefined;

    const { flavor, accent } = getSavedTheme();
    drawGlowSprite(canvas, flavor, accent);

    const handleThemeChange = (e) => {
      drawGlowSprite(canvas, e.detail.flavor, e.detail.accent);
    };

    let frameId = null;
    let mx = 0;
    let my = 0;

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        canvas.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        canvas.style.opacity = '1';
        frameId = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('ctp-theme-change', handleThemeChange);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('ctp-theme-change', handleThemeChange);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={GLOW_SIZE}
      height={GLOW_SIZE}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 opacity-0 will-change-transform"
    />
  );
};

const TAP_ACCENT_KEYS = ['mauve', 'blue', 'green', 'yellow', 'red', 'teal'];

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
      const palette = FLAVORS[getSavedTheme().flavor] || FLAVORS.mocha;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement('span');
        spark.className = 'tap-spark';
        const angle = baseAngle + (i * Math.PI * 2) / count + (Math.random() - 0.5) * 0.35;
        const dist = 24 + Math.random() * 14;
        spark.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        spark.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
        const colorKey = TAP_ACCENT_KEYS[(i + Math.floor(Math.random() * TAP_ACCENT_KEYS.length)) % TAP_ACCENT_KEYS.length];
        spark.style.backgroundColor = palette[colorKey];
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
    const { flavor, accent } = getSavedTheme();
    applyTheme(flavor, accent);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isEditableTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '`') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (!terminalOpen && e.key === 'a') {
        cycleAccent();
      } else if (!terminalOpen && e.key === 'f') {
        cycleFlavor();
      } else if (!terminalOpen && e.key === 'r') {
        resetTheme();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [terminalOpen]);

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
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />
        <ScrollReveal><About /></ScrollReveal>
        <ScrollReveal><Projects /></ScrollReveal>
        <ScrollReveal><Skills /></ScrollReveal>
        <ScrollReveal><Education /></ScrollReveal>
        <ScrollReveal><Contact /></ScrollReveal>
        <Footer />
      </main>

      {terminalOpen && (
        <Suspense fallback={null}>
          <TerminalOverlay onClose={() => setTerminalOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
