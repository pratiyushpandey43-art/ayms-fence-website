import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

/** Registers ScrollTrigger exactly once. Only ever called from inside a browser effect. */
export function ensureGsapRegistered() {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Shared breakpoints. These match the breakpoints already load-bearing in
 * src/index.css (the desktop-nav collapse at 1180/1181px, the tablet grid
 * shift at 900/901px, and the mobile shell at 640px) so animation logic
 * never disagrees with the stylesheet about which layout is active.
 */
export const MQ = {
  desktop: '(min-width: 1181px)',
  tabletDown: '(max-width: 1180px)',
  mobile: '(max-width: 640px)',
} as const;

export const EASE = 'power3.out';
