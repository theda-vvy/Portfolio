'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef, type CSSProperties } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { Original } from '@/components/show/original';
import { nabataForms, nabataMark, nabataWord } from '@/lib/marks/nabata';
import { breath, compound, fold } from '@/lib/originals/nabata';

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

/** The three pattern files. The compound lights up home by home. */
export function Compound() {
  return <Original className="nb-pattern" art={compound} label="The compound pattern: nested arches that share their walls." span={2020} small={900} from={[14, 14]} ground="#49530E" ink="#E0F2C0" lit="#A1B044" />;
}

export function Fold() {
  return <Original className="nb-pattern" art={fold} label="The overlapping fold: one line looping up and down in rows." span={2120} small={930} ground="#560900" ink="#8B0F00" lit="#FFDFDB" />;
}

/** Open, hold, release, return. The lines travel along themselves and come back, about six times a minute. */
export function Breathe() {
  return <Original className="nb-pattern" art={breath} label="The breathe sequence: tall wavy lines, side by side, moving like slow breathing." span={2060} small={1030} ground="#4B2502" ink="#965F2C" lit="#E2B07A" light="glow" breathe={[0, 210]} />;
}
