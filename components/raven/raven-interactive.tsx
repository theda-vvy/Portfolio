'use client';
/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
import { useEffect, useRef, useState } from 'react';
import { ravenPath } from '@/lib/raven-marks';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The bird, drawn as one unbroken line when it comes into view. */
export function RavenLine() {
  const node = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.dataset.drawn = ''; observer.disconnect(); }
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG drawing needs role="img" for its label.
    <svg ref={node} className="rv-line" viewBox="-1 -1 89 84" role="img" aria-label="The raven drawn as one continuous outline.">
      <path d={ravenPath} pathLength={1} />
    </svg>
  );
}

export type RavenRecord = { src: string; srcSet?: string; width: number; height: number; alt: string; sheet: string };

/** Records laid one on another. Each new picture covers the last, which turns into the coloured sheet behind it. */
export function RecordStack({ records }: { records: RavenRecord[] }) {
  const node = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = node.current;
    if (!element || reduceMotion()) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || paused) return;
    const timer = setInterval(() => setStep((value) => value + 1), 2600);
    return () => clearInterval(timer);
  }, [seen, paused]);
  const count = records.length;
  return (
    <div ref={node} className="rv-stack">
      <div className="rv-stack-pile" data-moved={step > 0 || undefined}>
        {records.map((record, index) => {
          const depth = (((step - index) % count) + count) % count;
          return (
            <div key={record.src} className="rv-sheet" data-depth={depth} aria-hidden={depth > 0 || undefined} style={{ background: record.sheet }}>
              <img src={record.src} srcSet={record.srcSet} sizes="(max-width: 700px) 60vw, 34vw" width={record.width} height={record.height} alt={record.alt} loading="lazy" decoding="async" />
            </div>
          );
        })}
      </div>
      <button type="button" className="rv-cover-button" aria-label={paused ? 'Play the stack of records' : 'Pause the stack of records'} onClick={() => setPaused(!paused)} />
    </div>
  );
}
