'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef, type CSSProperties, type ReactNode } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { Sketch, watchPointer } from '@/components/show/motion';
import { wattBottom, wattMark, wattTop, wattWord } from '@/lib/marks/wattflex';

const left = (d: string) => Number(d.match(/-?[\d.]+/)![0]);
/** A flat line. The power comes on and it becomes the wave. The pointer turns the current up. */
export function WattLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const waves = [...box.querySelectorAll<SVGGElement>('[data-wave]')], pointer = watchPointer(box);
    let power = 0, clock = 0;
    return {
      frame(time, dt) {
        clock += dt; if (clock < 2.4) return;
        power += ((pointer.at.near ? 1 : 0) - power) * (1 - Math.exp(-dt * 4));
        waves.forEach((wave, index) => { wave.style.transform = `scaleY(${(1 - power * (0.34 - 0.34 * Math.cos(time * 5.2 - index * 1.1))).toFixed(4)})`; });
      },
      stop() { pointer.stop(); },
    };
  });
  return (
    <div ref={ref} className="wf-logo">
      <svg viewBox="-1 48.6 270 41" role="img" aria-label="WattFlex">
        <g transform="translate(-45 52.4) scale(.74)" fill="#00857A">{wattMark.toReversed().map((d, index) => <g key={d.slice(0, 20)} data-wave=""><path className="wf-surge" d={d} style={{ '--at': `${0.35 + index * 0.16}s` } as CSSProperties} /></g>)}</g>
        <g transform="translate(66 0)" fill="#0B0B0F">{wattWord.map((d) => <path key={d.slice(0, 24)} className="wf-letter" d={d} style={{ '--at': `${(1.05 + left(d) * 0.0034).toFixed(2)}s` } as CSSProperties} />)}</g>
      </svg>
    </div>
  );
}

const SIDE = wattTop.length, middle = wattTop.map((top, index) => (top + wattBottom[index]) / 2), level = middle.reduce((sum, value) => sum + value, 0) / SIDE;
/** The brand’s wave, row after row, with a current running through it. It swells around the pointer. */
export function Current({ ground, ink, className = '', children }: { ground: string; ink: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`wf-current ${className}`}>
      <Sketch label="Rows of the WattFlex wave, flowing from left to right." start={() => {
        let px = 0.5, py = 0.5, power = 0, run = 0;
        return (paint, wide, tall, time, dt, at) => {
          const soft = 1 - Math.exp(-dt * 6);
          if (at.near) { px += (at.x - px) * soft; py += (at.y - py) * soft; }
          power += ((at.near ? 1 : 0) - power) * (1 - Math.exp(-dt * 3.5));
          run += dt * (0.1 + power * 0.22); if (!dt && time) run = 0.3;
          const long = Math.max(150, wide / 8), row = long * 1.4, rows = Math.ceil(tall / row) + 2, step = long / 60;
          paint.fillStyle = ground; paint.fillRect(0, 0, wide, tall); paint.fillStyle = ink;
          for (let line = -1; line < rows; line += 1) {
            const base = line * row + row * 0.45, shift = run * long + line * long * 0.34;
            const swell = (x: number) => {
              const pulse = Math.exp(-((((x / wide) - ((time * 0.17 + line * 0.06) % 1.7) + 0.35) / 0.16) ** 2)) * (1 - power);
              const near = Math.exp(-(((x - px * wide) ** 2 + (base - py * tall) ** 2) / (long * 1.7) ** 2)) * power;
              return 0.3 + 0.7 * (1 - power * 0.55) * 0.9 + pulse * 0.35 + near * 0.75;
            };
            const at2 = (x: number, edge: number[]) => { const u = ((((x - shift) / long) % 1) + 1) % 1 * SIDE, i = Math.floor(u), f = u - i; const mix = (list: number[]) => list[i % SIDE] * (1 - f) + list[(i + 1) % SIDE] * f; const mid = mix(middle) - level, half = mix(edge) - mix(middle); return base + (mid * swell(x) + half) * long; };
            paint.beginPath();
            for (let x = -step; x <= wide + step; x += step) { const y = at2(x, wattTop); if (x < 0) paint.moveTo(x, y); else paint.lineTo(x, y); }
            for (let x = wide + step; x >= -step; x -= step) paint.lineTo(x, at2(x, wattBottom));
            paint.closePath(); paint.fill();
          }
        };
      }} />
      {children}
    </div>
  );
}
