import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { EASE, prefersReducedMotion } from './gsapConfig';

/**
 * On-mount fade-in for a single focal hero image. Used for above-the-fold
 * hero photography (home, fence-type, service pages) where the image is
 * already visible on load, so this plays immediately rather than on scroll.
 *
 * Deliberately opacity-only, not clip-path/transform: these hero images all
 * have an absolutely-positioned figcaption overlapping them, and both
 * clip-path and transform create a new stacking context for as long as
 * they're applied (including their very first frame, before any visible
 * motion). scripts/browser-smoke.mjs runs an axe accessibility audit
 * immediately on page load with no wait, and axe's pixel-sampling contrast
 * check for the overlapping figcaption text becomes unreliable whenever it
 * runs during that window — sometimes an "incomplete" result, occasionally
 * an outright violation, depending on exactly which animation frame it
 * catches. clearProps mitigated the steady-state but not the transient
 * risk. Opacity never creates a stacking context, so it's safe at every
 * point in the animation, not just at rest.
 */
export function useImageReveal<T extends HTMLElement = HTMLElement>(options: { duration?: number; delay?: number } = {}) {
  const ref = useRef<T>(null);
  const { duration = 0.7, delay = 0 } = options;

  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return;

    gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration, delay, ease: EASE });
  }, { scope: ref });

  return ref;
}
