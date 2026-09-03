import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll reveal for elements marked with [data-reveal] inside `scopeRef`.
 *
 * Replaces AOS. Uses the ScrollTrigger instance the rest of the page already
 * runs on, so reveals stay in sync with Lenis instead of fighting it on a
 * second scroll listener.
 *
 * Markup:
 *   <div data-reveal>            fade + rise (default)
 *   <div data-reveal="fade">     fade only
 *   <div data-reveal data-reveal-delay="600">
 *
 * Honours prefers-reduced-motion: content renders in place, no transform.
 */
export function useReveal(scopeRef) {
  useEffect(() => {
    const scope = scopeRef?.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          reduced: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const targets = gsap.utils.toArray('[data-reveal]', scope);
          if (!targets.length) return;

          // Reduced motion: make sure nothing is left hidden, then stop.
          if (context.conditions.reduced) {
            gsap.set(targets, { opacity: 1, x: 0, y: 0, clearProps: 'transform' });
            return;
          }

          // data-reveal value -> starting offset. Empty/absent means "up".
          const offsets = {
            '': { y: 24 },
            up: { y: 24 },
            fade: {},
            left: { x: 40 },
            right: { x: -40 },
          };

          targets.forEach((el) => {
            const from = offsets[el.dataset.reveal] ?? offsets[''];
            const delay = parseFloat(el.dataset.revealDelay || 0) / 1000;

            gsap.fromTo(
              el,
              { opacity: 0, ...from },
              {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.8,
                delay,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: el,
                  start: 'top 85%',
                  once: true,
                },
              }
            );
          });
        }
      );
    }, scope);

    return () => ctx.revert();
  }, [scopeRef]);
}

export default useReveal;