'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef, type CSSProperties } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { Field, Sketch } from '@/components/show/motion';
import { nabataForms, nabataMark, nabataWord } from '@/lib/marks/nabata';
import { nabataTiles } from '@/lib/marks/nabata-patterns';

const left = (d: string) => Number(d.match(/-?[\d.]+/)![0]);
/** One line folds around itself until it holds a space. Then the name follows. */
export function NabataLogo() {
  return (
    <div className="nb-logo">
      <svg viewBox="-1 -2 255 55" role="img" aria-label="nabata">
        <defs><mask id="nb-wrap" maskUnits="userSpaceOnUse" x="-4" y="-6" width="66" height="66"><path className="nb-line" d={nabataForms.icon.trace[0]} transform="translate(.35 0)" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" pathLength={1} /><rect className="nb-whole" x="-4" y="-6" width="66" height="66" fill="#fff" /></mask></defs>
        <g className="nb-hold"><g mask="url(#nb-wrap)"><path d={nabataMark[0]} fill="#965F2C" /><path d={nabataMark[1]} fill="#FFF4D5" /></g></g>
        <g fill="#965F2C">{nabataWord.map((d) => <path key={d.slice(0, 24)} className="nb-letter" d={d} style={{ '--at': `${(1.55 + (left(d) - 90) * 0.0032).toFixed(2)}s` } as CSSProperties} />)}</g>
      </svg>
    </div>
  );
}

const forms = [
  { name: 'love' as const, ground: '#FFDFDB', edge: 21 }, { name: 'peace' as const, ground: '#84951E', edge: 21 }, { name: 'self' as const, ground: '#688BE0', edge: 0 }, { name: 'community' as const, ground: '#965F2C', edge: 0 },
];
/** Love, peace, self and community. Each is a closed line, drawn without lifting the pen, and drawn again when the pointer arrives. */
export function Forms() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const all = [...box.querySelectorAll<HTMLElement>('[data-form]')].map((node, index) => ({ node, lines: [...node.querySelectorAll<SVGPathElement>('.nb-trace')], rest: node.querySelector<SVGRectElement>('.nb-rest')!, drawn: -index * 0.22, grow: 0, near: false }));
    const stops = all.map((one) => {
      const enter = () => { one.near = true; one.drawn = 0; }, leave = () => { one.near = false; };
      one.node.addEventListener('pointerenter', enter); one.node.addEventListener('pointerleave', leave);
      return () => { one.node.removeEventListener('pointerenter', enter); one.node.removeEventListener('pointerleave', leave); };
    });
    return {
      frame(time, dt) {
        const area = box.getBoundingClientRect(); if (time < 0.05 || area.top > window.innerHeight * 0.75) return;
        all.forEach((one, index) => {
          one.drawn = Math.min(1, one.drawn + dt / 2.1);
          one.grow += ((one.near ? 1 : 0) - one.grow) * (1 - Math.exp(-dt * 6));
          const t = Math.max(0, one.drawn), p = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
          one.lines.forEach((line) => { line.style.strokeDashoffset = (1.002 * (1 - p)).toFixed(4); });
          one.rest.style.opacity = Math.max(0, (t - 0.86) / 0.14).toFixed(3);
          (one.node.firstElementChild as SVGElement).style.transform = `scale(${(1 + one.grow * 0.07 + Math.sin(time * 1.1 + index * 0.8) * 0.018).toFixed(4)})`;
        });
      },
      stop() { stops.forEach((stop) => stop()); },
    };
  });
  return (
    <div ref={ref} className="nb-forms" role="img" aria-label="Four line drawings that stand for love, peace, self and community.">
      {forms.map(({ name, ground, edge }) => {
        const form = nabataForms[name];
        return (
          <div key={name} data-form="" className="nb-form" style={{ background: ground }}>
            <svg viewBox="6 6 162 162" aria-hidden="true">
              <defs><mask id={`nb-${name}`} maskUnits="userSpaceOnUse" x="0" y="0" width="174" height="174">{form.trace.map((d) => <path key={d.slice(0, 24)} className="nb-trace" d={d} fill="none" stroke="#fff" strokeWidth={form.width * 3.4} strokeLinecap="butt" strokeLinejoin="round" pathLength={1} />)}<rect className="nb-rest" width="174" height="174" fill="#fff" /></mask></defs>
              <g mask={`url(#nb-${name})`}><path d={form.body} fill={form.fills[0]} stroke={form.fills[0]} strokeWidth={edge} /><path d={form.line} fill={form.fills[1]} /></g>
            </svg>
          </div>
        );
      })}
    </div>
  );
}

/** The compound: homes inside homes. Each one opens a little when the pointer comes near. */
export function Compound() {
  return (
    <Field className="nb-compound" label="Pattern of nested arches, like a compound seen from above." reach={0.15} pace={0.16} slant={0.4}>
      {Array.from({ length: 40 }, (_, index) => {
        const tile = nabataTiles[(index + Math.floor(index / 8)) % 2];
        return <div key={index} data-cell="" className="nb-tile"><svg viewBox={`${tile.x} ${tile.y} ${tile.w} ${tile.h}`} aria-hidden="true">{tile.d.map((d, ring) => <path key={d.slice(0, 24)} d={d} style={{ '--ring': ring } as CSSProperties} />)}</svg></div>;
      })}
    </Field>
  );
}

/** Open, hold, release, return. The lines breathe together, about six times a minute. */
export function Breathe({ ground, ink }: { ground: string; ink: string }) {
  return (
    <Sketch className="nb-breathe" label="Wavy lines that widen and settle like slow breathing." start={() => {
      let px = 0.5, py = 0.5, power = 0;
      return (paint, wide, tall, time, dt, at) => {
        const soft = 1 - Math.exp(-dt * 5);
        if (at.near) { px += (at.x - px) * soft; py += (at.y - py) * soft; }
        power += ((at.near ? 1 : 0) - power) * (1 - Math.exp(-dt * 3));
        const beat = (time % 9.5) / 9.5, smooth = (t: number) => t * t * (3 - 2 * t);
        const breath = beat < 0.38 ? smooth(beat / 0.38) : beat < 0.52 ? 1 : beat < 0.92 ? 1 - smooth((beat - 0.52) / 0.4) : 0;
        const lines = wide < 620 ? 7 : 10, gap = tall / lines, long = Math.max(200, wide / 4.4);
        paint.fillStyle = ground; paint.fillRect(0, 0, wide, tall);
        paint.strokeStyle = ink; paint.lineJoin = 'round'; paint.lineCap = 'round';
        for (let line = -2; line < lines + 2; line += 1) {
          const base = (line + 0.5) * gap;
          paint.lineWidth = gap * (0.4 + breath * 0.1);
          paint.beginPath();
          for (let x = -10; x <= wide + 10; x += 8) {
            const near = power * Math.exp(-(((x - px * wide) ** 2 + (base - py * tall) ** 2) / (long * 0.75) ** 2));
            const y = base + Math.sin((x / long) * Math.PI * 2 + time * 0.22) * gap * (0.3 + breath * 0.5 + near * 0.55);
            if (x < 0) paint.moveTo(x, y); else paint.lineTo(x, y);
          }
          paint.stroke();
        }
      };
    }} />
  );
}
