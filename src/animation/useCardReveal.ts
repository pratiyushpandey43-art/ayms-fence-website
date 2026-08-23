import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { EASE, MQ, ensureGsapRegistered, prefersReducedMotion } from './gsapConfig';

/**
 * One-shot scroll-triggered entrance for photo cards (fence types, projects):
 * the photo does a clip-path + scale reveal while the caption content rises
 * in alongside it (transform-only, no opacity — see useReveal.ts for why:
 * a partially-transparent caption is a real, catchable contrast violation
 * for the instant it's mid-fade, and ScrollTrigger fires immediately for
 * any card already within its "start" threshold on load, not only ones
 * scrolled to later). Used where the site's own spec calls out an
 * image-specific reveal distinct from a plain content rise (useReveal).
 */
export function useCardReveal<T extends HTMLElement = HTMLDivElement>(
  itemSelector: string,
  imageSelector = 'img',
) {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !scope.current) return;
      ensureGsapRegistered();

      const items = gsap.utils.toArray<HTMLElement>(itemSelector, scope.current);
      if (!items.length) return;

      const isTabletDown = window.matchMedia(MQ.tabletDown).matches;
      // Kept small — see useReveal.ts: a larger offset risks visually
      // overlapping a neighboring card's caption in tightly-packed grids
      // (e.g. .material-entry--2's extra margin-top), which axe flags as an
      // unresolvable-background contrast check.
      const y = isTabletDown ? 6 : 8;

      items.forEach((item, index) => {
        const image = item.querySelector<HTMLElement>(imageSelector);
        const imageContainer = image ? Array.from(item.children).find((child) => child.contains(image)) ?? image : null;
        const rest = Array.from(item.children).filter((child) => child !== imageContainer);

        if (image) gsap.set(image, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.05, transformOrigin: 'center center' });
        if (rest.length) gsap.set(rest, { y });

        const tl = gsap.timeline({
          delay: index * 0.08,
          scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' },
        });

        if (image) tl.to(image, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.9, ease: EASE, clearProps: 'clipPath,transform' });
        if (rest.length) tl.to(rest, { y: 0, duration: 0.6, ease: EASE }, image ? '-=0.55' : 0);
      });
    },
    { scope },
  );

  return scope;
}
