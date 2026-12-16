/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

type Item = { label: string; href: string };

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * The menu as a caliper. A fixed rule sits over the links; a sliding scale runs
 * the full width underneath. The needle marks the current page and glides to
 * whichever link is hovered or focused. The lower scale moves with the scroll,
 * and the readout gives the distance travelled down the page.
 */
export function CaliperNav({ items }: { items: Item[] }) {
  const root = useRef<HTMLDivElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const rule = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const [target, setTarget] = useState<number | null>(null);
  const [needle, setNeedle] = useState<{ x: number; ready: boolean }>({ x: 0, ready: false });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const path = window.location.pathname;
    const index = items.findIndex((item) => path === item.href || path.startsWith(`${item.href}/`));
    const frame = window.requestAnimationFrame(() => setActive(index));
    return () => window.cancelAnimationFrame(frame);
  }, [items]);

  const place = useCallback(() => {
    const box = root.current?.getBoundingClientRect();
    if (!box) return;
    const index = target ?? active;
    const link = index >= 0 ? links.current[index] : null;
    // With no current page (the homepage), the needle rests at zero on the rule.
    const zero = rule.current ? rule.current.getBoundingClientRect().left - box.left : 0;
    const x = link ? link.getBoundingClientRect().left + link.offsetWidth / 2 - box.left : zero;
    setNeedle({ x, ready: true });
  }, [active, target]);

  useIsoLayoutEffect(() => {
    place();
    // Re-measure once fonts settle and whenever the header changes size.
    const observer = new ResizeObserver(() => place());
    if (root.current) observer.observe(root.current);
    links.current.forEach((link) => link && observer.observe(link));
    void document.fonts?.ready.then(() => place());
    window.addEventListener('load', place);
    const late = window.setTimeout(place, 400);
    return () => {
      observer.disconnect();
      window.removeEventListener('load', place);
      window.clearTimeout(late);
    };
  }, [place]);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const shown = target ?? active;
  const reading = shown >= 0 ? `${String(shown + 1).padStart(2, '0')}` : '00';

  return (
    <div ref={root} className="caliper" data-ready={needle.ready} style={{ '--needle': `${needle.x}px`, '--travel': progress } as React.CSSProperties}>
      <div ref={rule} className="caliper-rule" aria-hidden="true" />
      <nav className="caliper-links" aria-label="Main navigation" onPointerLeave={() => setTarget(null)}>
        {items.map((item, index) => (
          <a
            key={item.href}
            ref={(node) => { links.current[index] = node; }}
            href={item.href}
            aria-current={index === active ? 'page' : undefined}
            onPointerEnter={() => setTarget(index)}
            onFocus={() => setTarget(index)}
            onBlur={() => setTarget(null)}
          >
            <span className="caliper-index meta">{String(index + 1).padStart(2, '0')}</span>{item.label}
          </a>
        ))}
      </nav>
      <div className="caliper-scale" aria-hidden="true">
        <div className="caliper-vernier" />
        <span className="caliper-readout meta">{(progress * 100).toFixed(1).padStart(5, '0')} mm</span>
      </div>
      <span className="caliper-needle" aria-hidden="true"><span className="caliper-tip meta">{reading}</span></span>
    </div>
  );
}
