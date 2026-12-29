'use client';
import { useEffect, useRef } from 'react';

/**
 * Lets the pictures on a page hang a little loose. Anything marked data-drift trails the scroll by its own amount,
 * data-slide does the same sideways, and data-sway tips from its top edge when the page is moved, then steadies.
 * Everything eases, nothing jumps. Reduced motion leaves the page as laid out.
 */
export function Loose() {
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const main = mark.current?.closest('main');
    if (!main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const all = [...main.querySelectorAll<HTMLElement>('[data-drift],[data-slide],[data-sway]')].map((node) => ({
      node, drift: Number(node.dataset.drift ?? 0), slide: Number(node.dataset.slide ?? 0), sway: Number(node.dataset.sway ?? 0),
      middle: 0, half: 0, now: 0, tilt: 0, speed: 0, fresh: true,
    }));
    let frame = 0, last = 0, scroll = window.scrollY, strength = 1;
    const measure = () => {
      strength = window.innerWidth < 901 ? 0.35 : 1;
      all.forEach((one) => { one.node.style.translate = ''; one.node.style.rotate = ''; });
      all.forEach((one) => {
        const box = one.node.getBoundingClientRect();
        one.middle = box.top + box.height / 2 + window.scrollY;
        one.half = box.height / 2;
        one.fresh = true;
      });
    };
    const tick = (time: number) => {
      const dt = Math.min(0.04, last ? (time - last) / 1000 : 0.016), view = window.innerHeight;
      last = time;
      const moved = Math.max(-90, Math.min(90, window.scrollY - scroll));
      scroll = window.scrollY;
      let busy = false;
      all.forEach((one) => {
        const away = (one.middle - scroll - view / 2) / view;
        if (Math.abs(away) > 0.9 + one.half / view) { one.fresh = true; one.tilt = 0; one.speed = 0; return; }
        const target = Math.max(-1, Math.min(1, away));
        if (one.fresh) { one.now = target; one.fresh = false; }
        one.now += (target - one.now) * (1 - Math.exp(-dt * 5));
        one.node.style.translate = `${(one.now * one.slide * strength).toFixed(2)}px ${(one.now * one.drift * strength).toFixed(2)}px`;
        if (one.sway) {
          one.speed += (moved * one.sway * strength - 26 * one.tilt - 3 * one.speed) * dt;
          one.tilt += one.speed * dt;
          one.node.style.rotate = `${Math.max(-3, Math.min(3, one.tilt)).toFixed(3)}deg`;
        }
        if (Math.abs(target - one.now) > 0.0005 || Math.abs(one.tilt) > 0.004 || Math.abs(one.speed) > 0.01) busy = true;
      });
      if (busy) frame = requestAnimationFrame(tick); else { frame = 0; last = 0; }
    };
    const run = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const size = new ResizeObserver(() => { measure(); run(); });
    size.observe(main);
    window.addEventListener('scroll', run, { passive: true });
    return () => { size.disconnect(); window.removeEventListener('scroll', run); cancelAnimationFrame(frame); };
  }, []);
  return <span ref={mark} hidden />;
}
