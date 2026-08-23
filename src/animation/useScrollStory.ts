import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EASE, MQ, ensureGsapRegistered, prefersReducedMotion } from './gsapConfig';

/**
 * The homepage "Built for Houston" signature story (.field-notes section).
 * Desktop: pins the section and scrubs through the four published install
 * steps, crossfading one pinned visual per step and marking each step
 * pending/active/complete via a data attribute. Tablet/mobile: no pin, each
 * step (which carries its own inline image at that breakpoint via CSS) just
 * fades/rises in as it's scrolled to, same as any other reveal.
 * No-ops entirely under prefers-reduced-motion.
 */
export function useScrollStory<T extends HTMLElement = HTMLElement>() {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !scope.current) return;
      ensureGsapRegistered();

      const section = scope.current;
      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        const images = gsap.utils.toArray<HTMLElement>('.field-notes__visual-image', section);
        const steps = gsap.utils.toArray<HTMLElement>('.field-note', section);
        const progressLine = section.querySelector<HTMLElement>('.field-notes__list-progress');
        if (!images.length || !steps.length) return;

        gsap.set(images, { opacity: (i: number) => (i === 0 ? 1 : 0) });
        if (progressLine) gsap.set(progressLine, { scaleY: 0 });
        steps.forEach((step, i) => step.setAttribute('data-step-state', i === 0 ? 'active' : 'pending'));

        const crossfade = gsap.timeline();
        for (let i = 1; i < images.length; i += 1) {
          crossfade
            .to(images[i - 1], { opacity: 0, duration: 1, ease: 'none' }, i - 1)
            .to(images[i], { opacity: 1, duration: 1, ease: 'none' }, i - 1);
        }

        let activeStep = 0;
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 1.5)}`,
          pin: true,
          scrub: 0.5,
          animation: crossfade,
          onUpdate: (self) => {
            if (progressLine) gsap.set(progressLine, { scaleY: self.progress });

            const next = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
            if (next === activeStep) return;
            activeStep = next;
            steps.forEach((step, i) => {
              step.setAttribute('data-step-state', i < activeStep ? 'complete' : i === activeStep ? 'active' : 'pending');
            });
          },
        });

        return () => trigger.kill();
      });

      mm.add(MQ.tabletDown, () => {
        const steps = gsap.utils.toArray<HTMLElement>('.field-note', section);
        if (!steps.length) return;

        steps.forEach((step) => {
          // Transform-only, no opacity — see useReveal.ts: a fading step's
          // heading/body text would be a real, catchable contrast violation
          // for the instant it's mid-transition. Small offset for the same
          // reason useReveal keeps its default small: avoid overlapping a
          // neighboring step in the stacked mobile layout.
          gsap.set(step, { y: 8 });
          gsap.to(step, {
            y: 0,
            duration: 0.6,
            ease: EASE,
            scrollTrigger: { trigger: step, start: 'top 88%', toggleActions: 'play none none none' },
          });
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return scope;
}
