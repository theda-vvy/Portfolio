'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef, type CSSProperties } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { Sketch, watchPointer } from '@/components/show/motion';
import { gidiMark, gidiSpin, gidiWord } from '@/lib/marks/gidigroove';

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

/** The sound wave as a turntable. It turns by itself, and the pointer drives it forwards or back. */
export function Turntable({ ground, ink }: { ground: string; ink: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const plate = box.querySelector<SVGGElement>('[data-record]')!, pointer = watchPointer(box);
    let angle = 0, speed = 34;
    return {
      frame(_, dt) { speed += pointer.at.dx * 700; pointer.at.dx = 0; speed = Math.max(-700, Math.min(700, speed + (34 - speed) * (1 - Math.exp(-dt * 0.9)))); angle += speed * dt; plate.style.transform = `rotate(${(angle % 360).toFixed(2)}deg)`; },
      stop() { pointer.stop(); },
    };
  });
  return <div ref={ref} className="gi-table" style={{ background: ground, color: ink }}><svg viewBox="-70 -110 1014 922" role="img" aria-label="The spiral sound wave turning like a record."><g fill="currentColor"><Record d={gidiSpin} cx={437} cy={351} tilt={32.3} flat={0.574} /></g></svg></div>;
}

/** The echo pattern as an equaliser: a row of ovals that rise and fall with a beat, and answer the pointer. */
export function Equaliser({ ground, ink, high = '#FFD9CC' }: { ground: string; ink: string; high?: string }) {
  return (
    <Sketch className="gi-equaliser" label="A row of tall ovals rising and falling like the bars of an equaliser." start={() => {
      const bars = Array.from({ length: 40 }, () => ({ h: 0.4, v: 0, near: 0 }));
      return (paint, wide, tall, time, dt, at) => {
        paint.fillStyle = ground; paint.fillRect(0, 0, wide, tall);
        const count = wide < 620 ? 11 : 21, gap = wide / count, beat = time * 2.05;
        const kick = Math.exp(-((beat % 1) * 4.2)) * 0.2;
        for (let index = 0; index < count; index += 1) {
          const bar = bars[index], x = (index + 0.5) / count;
          const song = 0.44 + 0.17 * Math.sin(time * 1.7 + index * 0.55) + 0.12 * Math.sin(time * 2.9 - index * 0.93) + 0.07 * Math.sin(time * 5.1 + index * 1.7) + kick * (0.5 + 0.5 * Math.cos(index * 0.9));
          const near = at.near ? Math.exp(-(((x - at.x) / 0.1) ** 2)) : 0;
          const goal = song * (1 - near) + near * (1.02 - Math.max(0, Math.min(1, at.y)) * 0.75);
          if (dt) for (let k = 0; k < 3; k += 1) { bar.v += ((120 * (goal - bar.h) - 13 * bar.v) * dt) / 3; bar.h += (bar.v * dt) / 3; } else if (time) bar.h = goal;
          bar.near += (near - bar.near) * (1 - Math.exp(-dt * 7));
          const height = Math.max(0.06, bar.h) * tall * 0.96;
          paint.beginPath(); paint.ellipse((index + 0.5) * gap, tall / 2, gap * 0.4, height / 2, 0, 0, Math.PI * 2);
          paint.fillStyle = ink; paint.fill();
          if (bar.near > 0.004) { paint.globalAlpha = Math.min(1, bar.near); paint.fillStyle = high; paint.fill(); paint.globalAlpha = 1; }
        }
      };
    }} />
  );
}

const forms = [{ x: 0.24, y: 0.45, rx: 0.17, ry: 0.4 }, { x: 0.5, y: 0.55, rx: 0.19, ry: 0.42 }, { x: 0.76, y: 0.5, rx: 0.16, ry: 0.35 }];
/** The flow form as a window onto a photograph. Its three ovals stretch and shrink, and make room for the pointer. */
export function Flow({ src, label, ground }: { src: string; label: string; ground: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const ovals = [...box.querySelectorAll('ellipse')], pointer = watchPointer(box), now = forms.map((form) => ({ ...form, v: 0, vw: 0 }));
    return {
      frame(time, dt) {
        const { at } = pointer;
        forms.forEach((form, index) => {
          const one = now[index], near = at.near ? Math.exp(-(((form.x - at.x) / 0.2) ** 2)) : 0;
          const ry = form.ry * (1 + Math.sin(time * 1.15 + index * 2.1) * 0.13 + near * 0.18), rx = form.rx * (1 - Math.sin(time * 1.15 + index * 2.1) * 0.05 + near * 0.3);
          for (let k = 0; k < 3; k += 1) { one.v += ((50 * (ry - one.ry) - 8 * one.v) * dt) / 3; one.ry += (one.v * dt) / 3; one.vw += ((50 * (rx - one.rx) - 8 * one.vw) * dt) / 3; one.rx += (one.vw * dt) / 3; }
          const y = form.y + Math.sin(time * 0.8 + index * 1.4) * 0.03;
          ovals[index].setAttribute('ry', (one.ry * 900).toFixed(2)); ovals[index].setAttribute('rx', (one.rx * 1600).toFixed(2)); ovals[index].setAttribute('cy', (y * 900).toFixed(2));
        });
      },
      stop() { pointer.stop(); },
    };
  });
  return (
    <div ref={ref} className="gi-flow" style={{ background: ground }}>
      <svg viewBox="0 0 1600 900" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
        <defs><clipPath id="gi-flow">{forms.map((form) => <ellipse key={form.x} cx={form.x * 1600} cy={form.y * 900} rx={form.rx * 1600} ry={form.ry * 900} />)}</clipPath></defs>
        <g clipPath="url(#gi-flow)"><image href={src} width="1600" height="1050" y="-80" preserveAspectRatio="xMidYMid slice" /></g>
      </svg>
    </div>
  );
}
