'use client';
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline drawings are labelled as images. */
import { useRef } from 'react';
import { useFrames } from '@/components/raven/raven-interactive';
import { Field, watchPointer } from '@/components/show/motion';
import { punchinLines, punchinWord } from '@/lib/marks/punchin';
import { punchinSun } from '@/lib/marks/punchin-sun';

const surface = (flat: number, tilt: number, time: number) => {
  let d = 'M-60 420';
  for (let x = -60; x <= 964; x += 32) d += `L${x} ${(24 + Math.sin(x * 0.0105 + time * 3.1) * flat + Math.sin(x * 0.023 - time * 4.4) * flat * 0.42 + ((x - 452) / 452) * tilt).toFixed(1)}`;
  return `${d}L964 420Z`;
};

/** Punch is poured into the letters. Once they are full, the pointer sets the level and the drink sloshes. */
export function PunchinLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const level = box.querySelector<SVGGElement>('[data-level]')!, drink = box.querySelector<SVGPathElement>('[data-drink]')!;
    const pointer = watchPointer(box);
    let y = 0, v = 0, tilt = 0, vt = 0, stir = 16, clock = 0;
    return {
      frame(time, dt) {
        clock += dt;
        const { at } = pointer, goal = at.near && clock > 2.6 ? 20 + Math.min(1, Math.max(0, at.y)) * 235 : -30;
        if (clock > 2.4) stir += ((at.near ? 11 : 5) + Math.min(16, Math.abs(v) * 0.06) - stir) * (1 - Math.exp(-dt * 3));
        for (let k = 0; k < 3; k += 1) { v += ((38 * (goal - y) - 7.5 * v) * dt) / 3; y += (v * dt) / 3; vt += ((60 * -tilt - 4.6 * vt) * dt) / 3; tilt += (vt * dt) / 3; }
        vt += at.dx * 900; at.dx = 0;
        level.style.transform = `translateY(${y.toFixed(2)}px)`;
        drink.setAttribute('d', surface(stir, Math.max(-60, Math.min(60, tilt)), time));
      },
      stop() { pointer.stop(); },
    };
  });
  return (
    <div ref={ref} className="pu-logo">
      <svg viewBox="0 0 904 263" role="img" aria-label="Punchin’">
        <defs><clipPath id="pu-word">{punchinWord.map((d) => <path key={d.slice(0, 24)} d={d} />)}</clipPath></defs>
        <g fill="#FFE3BF">{punchinWord.map((d) => <path key={d.slice(0, 24)} d={d} />)}</g>
        <g clipPath="url(#pu-word)"><g className="pu-pour"><g data-level="" style={{ transform: 'translateY(-30px)' }}><path data-drink="" d={surface(16, 0, 0)} fill="#FF8A00" /></g></g></g>
      </svg>
    </div>
  );
}

const part = (from: number, to: number) => punchinSun.slice(from, to).map(({ d, f }) => <path key={d.slice(0, 32)} d={d} fill={f} />);
/** The sun from the pouch. It dances on the spot, turns its rays, waves, and keeps an eye on the pointer. */
export function Sun() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const find = (name: string) => box.querySelector<SVGGElement>(`[data-part="${name}"]`)!;
    const all = find('all'), rays = find('rays'), left = find('left'), right = find('right'), body = find('body'), eyes = find('eyes'), lids = find('lids');
    const pointer = watchPointer(box);
    let turn = 0, spin = 9, look = { x: 0, y: 0 }, cheer = 0;
    return {
      frame(time, dt) {
        const { at } = pointer, beat = time * 3.5, soft = 1 - Math.exp(-dt * 9);
        spin += Math.abs(at.dx) * 260; at.dx = 0; at.dy = 0;
        spin += (9 - spin) * (1 - Math.exp(-dt * 1.6)); turn += Math.min(spin, 320) * dt;
        cheer += ((at.near ? 1 : 0) - cheer) * (1 - Math.exp(-dt * 5));
        const hop = Math.abs(Math.sin(beat)) * (9 + cheer * 9), sway = Math.sin(beat) * (1.6 + cheer * 1.6);
        const tx = at.near ? Math.max(-1, Math.min(1, (at.x - 0.5) * 2.6)) * 17 : Math.sin(time * 0.8) * 13, ty = at.near ? Math.max(-1, Math.min(1, (at.y - 0.42) * 2.6)) * 20 : Math.cos(time * 0.6) * 6;
        look = { x: look.x + (tx - look.x) * soft, y: look.y + (ty - look.y) * soft };
        all.style.transform = `rotate(${sway.toFixed(2)}deg)`;
        body.style.transform = `translateY(${(-hop).toFixed(2)}px)`;
        rays.style.transform = `translateY(${(-hop).toFixed(2)}px) rotate(${turn.toFixed(2)}deg)`;
        left.style.transform = `translateY(${(-hop).toFixed(2)}px) rotate(${(Math.sin(beat + 0.6) * 7 + cheer * 16).toFixed(2)}deg)`;
        right.style.transform = `translateY(${(-hop).toFixed(2)}px) rotate(${(-Math.sin(beat * 2) * (5 + cheer * 9) - cheer * 20).toFixed(2)}deg)`;
        eyes.style.transform = `translate(${look.x.toFixed(2)}px,${look.y.toFixed(2)}px)`;
        const blink = time % 3.7; lids.style.transform = `scaleY(${blink < 0.16 ? (0.08 + Math.abs(blink - 0.08) * 11.5).toFixed(3) : 1})`;
      },
      stop() { pointer.stop(); },
    };
  });
  return (
    <div ref={ref} className="pu-sun">
      <svg viewBox="-60 -40 1616 1560" role="img" aria-label="The Punchin’ sun with a wide smile, waving both hands.">
        {part(0, 2)}
        <g data-part="all" style={{ transformOrigin: '748px 1420px' }}>
          <g data-part="rays" style={{ transformOrigin: '727px 603px' }}>{part(2, 4)}</g>
          {part(4, 20)}
          <g data-part="left" style={{ transformOrigin: '430px 690px' }}>{part(20, 26)}{part(63, 65)}</g>
          {part(28, 40)}
          <g data-part="body">
            {part(26, 28)}{part(40, 44)}
            <g data-part="lids" style={{ transformOrigin: '712px 540px' }}>{part(44, 48)}<g data-part="eyes">{part(48, 50)}</g></g>
            {part(50, 57)}
          </g>
          <g data-part="right" style={{ transformOrigin: '1060px 640px' }}>{part(57, 63)}</g>
        </g>
      </svg>
    </div>
  );
}

/** Two lines from the campaign, running past each other. The pointer pulls them along. */
export function Lines() {
  const ref = useRef<HTMLDivElement>(null);
  useFrames(ref, (box) => {
    const rows = [...box.querySelectorAll<HTMLElement>('[data-row]')], pointer = watchPointer(box);
    const at = rows.map((_, index) => index * -0.17); let speed = 0.05;
    return {
      frame(_, dt) {
        speed += Math.abs(pointer.at.dx) * 0.9; pointer.at.dx = 0;
        speed += (0.05 - speed) * (1 - Math.exp(-dt * 1.7));
        rows.forEach((row, index) => {
          const one = (row.firstElementChild as HTMLElement).offsetWidth, wide = box.clientWidth;
          at[index] += Math.min(speed, 1.1) * dt * (index % 2 ? 1 : -1);
          const x = (((at[index] * wide) % one) + one) % one - one;
          row.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
        });
      },
      stop() { pointer.stop(); },
    };
  });
  return (
    <div ref={ref} className="pu-lines" role="img" aria-label="No permission, just punch.">
      {[0, 1, 0, 1].map((line, index) => <div key={index} data-row="" className={`pu-line pu-line-${index}`}>{[0, 1, 2, 3].map((copy) => <span key={copy}><svg viewBox={`0 0 ${punchinLines[line].w} ${punchinLines[line].h}`} style={{ width: `${(punchinLines[line].w / 1920) * 62}cqw` }} aria-hidden="true"><path d={punchinLines[line].d} /></svg></span>)}</div>)}
    </div>
  );
}

/** Pineapple skin. Each scale ripens under the pointer. */
export function Pineapple() {
  return (
    <Field className="pu-pineapple" label="Orange pattern of pointed arches, like the skin of a pineapple." reach={0.17} pace={0.22} slant={0.5}>
      {Array.from({ length: 66 }, (_, index) => <div key={index} data-cell="" className="pu-scale"><svg viewBox="-54 -66 108 132" aria-hidden="true"><path className="pu-flesh" d="M-54 130V66C-46 -4 -28 -58 0 -58C28 -58 46 -4 54 66V130Z" /><path className="pu-rind" d="M-54 66C-46 -4 -28 -58 0 -58C28 -58 46 -4 54 66" /></svg></div>)}
    </Field>
  );
}
