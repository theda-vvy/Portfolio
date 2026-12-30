'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef, type CSSProperties } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { Original } from '@/components/show/original';
import { afriforgeMark, afriforgeWord } from '@/lib/marks/afriforge';
import { rebar, seamless } from '@/lib/originals/afriforge';

const [low, high] = afriforgeMark[0].split(/(?=M)/);
/** The three pillars of the mark, and the middle line of each beam in them, in the order they go up. */
const pillars = [
  { d: low, x: -0.7, y: 1, beams: ['M10.4 25.4L22 33.1L24.9 31.2L24.9 12.6', 'M4.2 13.4L26 28'] },
  { d: high, x: 1, y: -0.4, beams: ['M31.2 30V4', 'M20 11.6L31.9 3.6L37.5 7.4V17.6'] },
  { d: afriforgeMark[1], x: -1, y: -0.7, beams: ['M11.6 2L6.2 5.6V7.4L21 17.2', 'M22.6 2L11 9.8'] },
];

/** The beams are laid one at a time, from the ground up, and lock into the mark. The pointer loosens the joints. */
export function AfriforgeLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const parts = [...box.querySelectorAll<SVGGElement>('[data-pillar]')];
    let open = 0, speed = 0, goal = 0, clock = 0;
    const move = (event: PointerEvent) => { const area = box.getBoundingClientRect(); goal = Math.exp(-((Math.hypot(event.clientX - area.left - area.width * 0.12, event.clientY - area.top - area.height / 2) / 190) ** 2)); };
    window.addEventListener('pointermove', move, { passive: true });
    return {
      frame(_, dt) {
        clock += dt; if (clock < 2.8) return;
        for (let k = 0; k < 3; k += 1) { speed += ((70 * (goal - open) - 9 * speed) * dt) / 3; open += (speed * dt) / 3; }
        parts.forEach((part, index) => { part.style.transform = `translate(${(pillars[index].x * open * 2.4).toFixed(3)}px,${(pillars[index].y * open * 2.4).toFixed(3)}px)`; });
      },
      stop() { window.removeEventListener('pointermove', move); },
    };
  });
  return (
    <div ref={ref} className="af-logo">
      <svg viewBox="4 0 160 36.6" role="img" aria-label="Afriforge">
        <defs>{pillars.map((pillar, index) => <mask key={pillar.d} id={`af-${index}`} maskUnits="userSpaceOnUse" x="0" y="-4" width="44" height="44">{pillar.beams.map((d, beam) => <path key={d} className="af-beam" d={d} pathLength={1} style={{ '--at': `${0.25 + index * 0.42 + beam * 0.26}s` } as CSSProperties} />)}</mask>)}</defs>
        <g fill="#FA5E13">{pillars.map((pillar, index) => <g key={pillar.d} data-pillar=""><path d={pillar.d} mask={`url(#af-${index})`} /></g>)}</g>
        <g fill="#3E0000">{afriforgeWord.map((d, index) => <path key={d} className="af-letter" d={d} style={{ '--at': `${1.35 + index * 0.055}s` } as CSSProperties} />)}</g>
      </svg>
    </div>
  );
}

/** The rebar pattern file: the steel that goes inside concrete, as a drawing. */
export function Rebar() {
  return <Original className="oa-tile" art={rebar} label="The rebar pattern: thin straight lines crossing in three directions." span={440} small={440} from={[22, 12]} ground="#F6F8FE" ink="#C5C8F4" lit="#4B4FE0" light="glow" line={1.35} />;
}

/** The seamless pattern file: the three pillars of the mark, locked together. */
export function Seamless() {
  return <Original className="oa-tile" art={seamless} label="The seamless pattern: the bars of the mark repeated in orange, without gaps." span={502} small={400} ground="#FEF9F6" ink="#FA5E13" lit="#3E0000" />;
}
