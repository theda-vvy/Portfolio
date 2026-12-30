'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef, type CSSProperties } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { watchPointer } from '@/components/show/motion';
import { Original } from '@/components/show/original';
import { gidiCloud, gidiMark, gidiSpin, gidiWord } from '@/lib/marks/gidigroove';
import { echo } from '@/lib/originals/gidigroove';

/** A shape turned flat on its own tilted plane, the way a record turns when you look at it from the side. */
function Record({ d, cx, cy, tilt, flat, className = '' }: { d: string; cx: number; cy: number; tilt: number; flat: number; className?: string }) {
  return <g transform={`translate(${cx} ${cy}) rotate(${tilt}) scale(1 ${flat})`}><g className={className} data-record=""><g transform={`scale(1 ${1 / flat}) rotate(${-tilt}) translate(${-cx} ${-cy})`}><path d={d} /></g></g></g>;
}
const left = (d: string) => Number(d.match(/-?[\d.]+/)![0]);

/** The G spins like a record and the letters come up like the bars of an equaliser. The pointer can spin it again. */
export function GidiLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const mark = box.querySelector<SVGGElement>('[data-record]')!, pointer = watchPointer(box);
    let angle = 0, speed = 0, clock = 0;
    return {
      frame(_, dt) {
        clock += dt; if (clock < 2.6) { pointer.at.dx = 0; return; }
        speed += pointer.at.dx * 1500; pointer.at.dx = 0;
        speed = Math.max(-1300, Math.min(1300, speed)) * Math.exp(-dt * 1.3);
        const home = Math.round(angle / 360) * 360;
        if (Math.abs(speed) < 210 && !pointer.at.near) speed += (home - angle) * dt * 14;
        angle += speed * dt;
        mark.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      },
      stop() { pointer.stop(); },
    };
  });
  return (
    <div ref={ref} className="gi-logo">
      <svg viewBox="-1 -6 334 66" role="img" aria-label="Gidigroove">
        <g fill="#F76B44"><Record d={gidiMark} cx={25} cy={26} tilt={31} flat={0.64} className="gi-turn" /></g>
        <g fill="#2F0068">{gidiWord.map((d) => <path key={d.slice(0, 24)} className="gi-letter" d={d} style={{ '--at': `${(0.75 + (left(d) - 76) * 0.0042).toFixed(2)}s` } as CSSProperties} />)}</g>
      </svg>
    </div>
  );
}

/** The sound wave file, turning by itself as one piece. The pointer drives it forwards or back. */
export function Turntable({ ground, ink }: { ground: string; ink: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const plate = box.querySelector<SVGGElement>('[data-record]')!, pointer = watchPointer(box);
    let angle = 0, speed = 14;
    return {
      frame(_, dt) { speed += pointer.at.dx * 420; pointer.at.dx = 0; speed = Math.max(-420, Math.min(420, speed + (14 - speed) * (1 - Math.exp(-dt * 0.9)))); angle += speed * dt; plate.style.transform = `rotate(${(angle % 360).toFixed(2)}deg)`; },
      stop() { pointer.stop(); },
    };
  });
  return <div ref={ref} className="gi-table" style={{ background: ground, color: ink }}><svg viewBox="-113 -199 1100 1100" role="img" aria-label="The spiral sound wave, turning."><g data-record="" className="gi-plate" fill="currentColor"><path d={gidiSpin} /></g></svg></div>;
}

/** The echo file: a row of equal ovals passing by like a steady beat. A sweep of the pointer speeds it up. */
export function Echo() {
  return <Original className="gi-echo" art={echo} label="The echo: a row of tall ovals, side by side." span={1525} small={1144} from={[0, -7]} ground="#F76B44" ink="#FF8A67" lit="#FFD9CC" drift={[46, 0]} push={1100} />;
}

/** The flow form as a window onto a photograph. The outline stays as drawn, and the picture moves behind it. */
export function Flow({ src, label, ground }: { src: string; label: string; ground: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const picture = box.querySelector('image')!, pointer = watchPointer(box);
    let x = 0, y = 0;
    return {
      frame(time, dt) {
        const { at } = pointer, soft = 1 - Math.exp(-dt * 3), gx = at.near ? (0.5 - at.x) * 190 : Math.sin(time * 0.35) * 80, gy = at.near ? (0.5 - at.y) * 60 : Math.cos(time * 0.27) * 22;
        x += (gx - x) * soft; y += (gy - y) * soft;
        picture.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`;
      },
      stop() { pointer.stop(); },
    };
  });
  return (
    <div ref={ref} className="gi-flow" style={{ background: ground }}>
      <svg viewBox="55 -30 1200 1200" role="img" aria-label={label}>
        <defs><clipPath id="gi-flow"><path d={gidiCloud} /></clipPath></defs>
        <g clipPath="url(#gi-flow)"><image href={src} x="-300" y="-20" width="1900" height="1190" preserveAspectRatio="xMidYMid slice" /></g>
      </svg>
    </div>
  );
}
