'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef, type CSSProperties } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { watchPointer } from '@/components/show/motion';
import { Original } from '@/components/show/original';
import { wattMark, wattWord } from '@/lib/marks/wattflex';
import { waves } from '@/lib/originals/wattflex';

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

/** The pattern file, flowing from left to right. The waves keep their shape, and a sweep of the pointer carries them along. */
export function Current() {
  return <Original className="wf-current" art={waves} label="The WattFlex wave pattern in turquoise, flowing from left to right." span={1160} small={560} ground="#03E4D3" ink="#9BFFF7" lit="#FFFFFF" light="glow" drift={[34, 0]} push={900} />;
}
