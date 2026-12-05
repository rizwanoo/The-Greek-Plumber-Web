import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicMotion(containerRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Hero / immediate entrance elements
      gsap.utils.toArray<HTMLElement>('[data-gsap="hero-rise"]').forEach((el, index) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            delay: 0.08 * index,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      });

      // Scroll-triggered editorial reveals
      gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      // Staggered image sequences
      gsap.utils.toArray<HTMLElement>('[data-gsap="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-gsap-item]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true,
            },
          },
        );
      });

      // Subtle vertical parallax on full-bleed photos
      gsap.utils.toArray<HTMLElement>('[data-gsap="parallax"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: -18 },
          {
            y: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      });
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
