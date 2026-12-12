'use client';

import { useEffect, useState } from 'react';
// Loaded first so framer's skipAnimations follows "reduce motion" before any
// page-level framer animation is created (lib/reducedMotion.ts).
import '@/lib/reducedMotion';

/**
 * Yoca — page transition (App Router template).
 * A slanted Electric Lime wipe (the mark's 4.83° lean) sweeps off the page
 * toward the end edge while the content fades in beneath it and `main`
 * rises 14 px. Nothing moves under prefers-reduced-motion.
 *
 * Both animations are CSS keyframes (app/globals.css: `page-wipe`,
 * `page-fade`, `page-rise`), not framer-motion, for two reasons:
 *  - the server-rendered HTML must be readable on its own: with inline
 *    `opacity:0` / a full-screen lime rectangle as the initial state, the page
 *    stayed blank until the JS bundle ran (slow networks, JS off, crawlers);
 *    CSS animations run as soon as the stylesheet loads and finish without JS;
 *  - the content wrapper must never carry a `transform`: a transformed
 *    ancestor becomes the containing block for `position: fixed`, so the site
 *    header (rendered inside each page) was positioned relative to the
 *    wrapper for the duration of every page transition. The wrapper only
 *    fades; the rise is applied to `main`, which holds no fixed header.
 * Reduced motion is CSS-only as well (the server cannot know the preference,
 * so a JS branch would break hydration): the wipe is hidden and the
 * animations are disabled from the first paint.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [wipeDone, setWipeDone] = useState(false);
  // While its fade runs, the wrapper is a stacking context (Chrome composites
  // animated opacity), so the fixed site header inside it (z-100) would sit
  // under the mobile menu panel portaled to <body> (z-90). Once the fade has
  // ended the animation is removed, and the header competes at body level again.
  const [entered, setEntered] = useState(false);

  // The wipe is removed from the DOM once its animation ends — and no later
  // than 1.2s regardless (background tabs pause animations).
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setWipeDone(true);
      setEntered(true);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {!wipeDone && (
        <div
          aria-hidden="true"
          className="page-wipe pointer-events-none fixed inset-0 z-[95] bg-yoca-lime motion-reduce:hidden"
          onAnimationEnd={() => setWipeDone(true)}
        />
      )}
      <div
        className={entered ? 'page-enter page-enter-done' : 'page-enter'}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setEntered(true);
        }}
      >
        {children}
      </div>
    </>
  );
}
