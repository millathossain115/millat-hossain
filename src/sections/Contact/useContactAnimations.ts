'use client';

import { RefObject, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface UseContactAnimationsProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export default function useContactAnimations({ sectionRef }: UseContactAnimationsProps) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const section = sectionRef.current;
    if (prefersReducedMotion || !section) return;

    let refreshFrameId: number | null = null;

    const ctx = gsap.context(() => {
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      const card = section.querySelector<HTMLElement>('.contact-profile-card');
      const titleLines = gsap.utils.toArray<HTMLElement>(
        '.contact-title-line',
        section
      );
      const formItems = gsap.utils.toArray<HTMLElement>(
        '.contact-form-item',
        section
      );

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 25%',
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true,
          refreshPriority: -4,
        },
      });

      if (card) {
        timeline.fromTo(
          card,
          {
            x: isDesktop ? -56 : 0,
            y: isDesktop ? 0 : 32,
            opacity: 0,
            rotateY: isDesktop ? -6 : 0,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            rotateY: 0,
            duration: 0.9,
            ease: 'power3.out',
          },
          0
        );
      }

      if (titleLines.length > 0) {
        timeline.fromTo(
          titleLines,
          { y: '105%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
          },
          0.15
        );
      }

      if (formItems.length > 0) {
        timeline.fromTo(
          formItems,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power2.out',
          },
          0.3
        );
      }

      refreshFrameId = window.requestAnimationFrame(() => {
        refreshFrameId = null;
        ScrollTrigger.refresh();
      });
    }, sectionRef);

    return () => {
      if (refreshFrameId !== null) {
        window.cancelAnimationFrame(refreshFrameId);
      }
      ctx.revert();
    };
  }, [sectionRef]);
}
