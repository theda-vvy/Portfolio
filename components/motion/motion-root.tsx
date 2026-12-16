'use client';
import { useEffect } from 'react';

/**
 * Turns on the shared motion building blocks in foundations.css.
 * Elements with data-motion get data-inview="true" the first time they enter
 * the viewport. Content stays visible if this script never runs.
 */
export function MotionRoot() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = () => document.querySelectorAll<HTMLElement>('[data-motion]:not([data-inview])');
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.inview = 'true';
          observer.unobserve(entry.target);
        }),
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    // Anything already on screen at load is revealed in the same frame the
    // start state is applied, so above-the-fold content never flashes empty.
    targets().forEach((node) => observer.observe(node));
    root.dataset.motion = 'ready';
    // Watch for sections that mount later (client components, tabs).
    const mutations = new MutationObserver(() => targets().forEach((node) => observer.observe(node)));
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
      delete root.dataset.motion;
    };
  }, []);
  return null;
}
