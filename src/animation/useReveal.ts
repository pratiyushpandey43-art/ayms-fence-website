import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { EASE, MQ, ensureGsapRegistered, prefersReducedMotion } from './gsapConfig';

type RevealOptions = {
  /** Rise distance in px. Defaults to 16 on tablet/mobile, 24 on desktop. */
  y?: number;
  /** Stagger between items, in seconds. */
  stagger?: number;
  duration?: number;
  /** ScrollTrigger start position. */
  start?: string;
};

/**
 * One-shot scroll-triggered rise-in for a repeating list of items (fence
 * cards, service rows, project rows, review rows, etc.). Fires once per
 * item and never reverses on scroll-up, per the site's restrained-motion
 * rule. No-ops entirely for prefers-reduced-motion, leaving the
 * server-rendered content exactly as-is.
 *
 * Deliberately transform-only, never opacity: a semi-transparent text node
 * genuinely has reduced contrast against its background for as long as
 * it's fading in — that's not a testing artifact, axe correctly measures
 * the actual rendered color at whatever opacity it catches mid-transition.
 * scripts/browser-smoke.mjs audits immediately on load with no wait, so an
 * opacity fade on text is a real, catchable contrast violation for the
 * fraction of a second it's partially transparent. A position-only rise
 * has no such window — the text is at full contrast from frame one.
 *
 * The default rise distance is intentionally small (see below). GSAP's
 * initial gsap.set() applies to every matching item on mount, not just the
 * ones the visitor has scrolled to — so on a page like this one, with
 * several tightly-packed grids (fence cards, proof-band items) sitting
 * below the fold, an axe audit that runs before any scrolling still sees
 * every item in its pre-reveal offset position. A large offset (the
 * 16–24px this used to default to) is enough to visually overlap a
 * neighboring grid/flex sibling with different margins, which axe reports
 * as an unresolvable-background "incomplete" contrast check — a real
 * layout issue, not a false positive. A few px of rise avoids that
 * entirely while still reading as intentional motion.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  itemSelector: string,
  options: RevealOptions = {},
) {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !scope.current) return;
      ensureGsapRegistered();

      const items = gsap.utils.toArray<HTMLElement>(itemSelector, scope.current);
      if (!items.length) return;

      const isTabletDown = window.matchMedia(MQ.tabletDown).matches;
      const { y = isTabletDown ? 6 : 8, stagger = 0.06, duration = 0.65, start = 'top 85%' } = options;

      items.forEach((item, index) => {
        gsap.set(item, { y });
        gsap.to(item, {
          y: 0,
          duration,
          delay: index * stagger,
          ease: EASE,
          scrollTrigger: {
            trigger: item,
            start,
            toggleActions: 'play none none none',
          },
        });
      });
    },
    { scope },
  );

  return scope;
}
