'use client';
import { Sketch, clamp } from '@/components/show/motion';

/** A shape from a brand file, exactly as it was drawn. x and y are its middle, mx and my the middle of the group it belongs to. */
type Shape = { d: string; x: number; y: number; w: number; h: number; mx?: number; my?: number; star?: boolean; rule?: CanvasFillRule; band?: number[] };
/** A pattern file: its shapes, and how far apart they repeat. No repeat means the file is one picture. */
export type Art = { repeat: number[] | null; shapes: Shape[] };

type Props = {
  art: Art; label: string; className?: string;
  /** How many of the file's own units fit across the box, on a wide screen and on a phone. */
  span: number; small?: number;
  /** Where to start in the file. */
  from?: [number, number];
  ground: string; ink: string; lit: string; litGround?: string;
  /** The shapes light up one by one, or a soft light passes over the whole pattern. */
  light?: 'shapes' | 'glow';
  /** Whole shapes may rise, or grow a little. They are never bent. */
  lift?: number; grow?: number;
  /** Travel in file units per second, and how much a sweep of the pointer adds. */
  drift?: [number, number]; push?: number;
  /** Travel out and back with a hold at each end, in file units, instead of drifting on. */
  breathe?: [number, number];
  /** Width of the line, for files drawn in strokes. */
  line?: number; reach?: number;
};

const rgb = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const smooth = (t: number) => t * t * (3 - 2 * t);
const STEPS = 24;

/** Paints a brand's own pattern file edge to edge. The artwork stays as drawn: it is only lit, moved as a whole, or lifted piece by piece. */
export function Original({ art, label, className, span, small = span * 0.6, from = [0, 0], ground, ink, lit, litGround, light = 'shapes', lift = 0, grow = 0, drift = [0, 0], push = 0, breathe, line = 0, reach = 0.15 }: Props) {
  return (
    <Sketch className={className} label={label} start={() => {
      const paths = art.shapes.map((shape) => new Path2D(shape.d));
      const [a, b] = [rgb(ink), rgb(lit)];
      const inks = Array.from({ length: STEPS + 1 }, (_, step) => `rgb(${a.map((value, index) => Math.round(value + ((b[index] - value) * step) / STEPS)).join(' ')})`);
      const over = light === 'glow' ? document.createElement('canvas') : null, glow = over?.getContext('2d') ?? null;
      let px = 0.5, py = 0.5, power = 0, gone = 0, extra = 0, slid = 0;
      return (paint, wide, tall, time, dt, at) => {
        const scale = wide / (wide < 620 ? small : span), soft = 1 - Math.exp(-dt * 7);
        if (at.near && dt) { if (power < 0.03) { px = at.x; py = at.y; } px += (at.x - px) * soft; py += (at.y - py) * soft; }
        power += ((at.near ? 1 : 0) - power) * (1 - Math.exp(-dt * 3.4));
        extra += at.dx * push; at.dx = 0; extra *= Math.exp(-dt * 1.6); extra = clamp(extra, -900, 900);
        gone += dt; slid += extra * dt;
        let sx = from[0] - drift[0] * gone - slid, sy = from[1] - drift[1] * gone;
        if (breathe) { const beat = (time % 9.5) / 9.5, out = beat < 0.38 ? smooth(beat / 0.38) : beat < 0.5 ? 1 : beat < 0.9 ? 1 - smooth((beat - 0.5) / 0.4) : 0; sx += breathe[0] * out; sy += breathe[1] * out; }
        const [rx, ry] = art.repeat ?? [0, 0], ww = wide / scale, hh = tall / scale;
        if (rx) sx = ((sx % rx) + rx) % rx;
        if (ry) sy = ((sy % ry) + ry) % ry;
        const sharp = paint.getTransform().a;
        const each = (draw: (shape: Shape, path: Path2D, dx: number, dy: number) => void) => art.shapes.forEach((shape, index) => {
          const left = shape.x - shape.w / 2, top = shape.y - shape.h / 2, room = lift + line;
          const x0 = rx ? Math.ceil((sx - left - shape.w - room) / rx) : 0, x1 = rx ? Math.floor((sx + ww - left + room) / rx) : 0;
          const y0 = ry ? Math.ceil((sy - top - shape.h - room) / ry) : 0, y1 = ry ? Math.floor((sy + hh - top + room) / ry) : 0;
          for (let row = y0; row <= y1; row += 1) for (let column = x0; column <= x1; column += 1) draw(shape, paths[index], column * rx - sx, row * ry - sy);
        });
        const lay = (to: CanvasRenderingContext2D, shape: Shape, path: Path2D, dx: number, dy: number, ox: number, oy: number) => {
          to.setTransform(sharp * scale, 0, 0, sharp * scale, sharp * (dx * scale - ox), sharp * (dy * scale - oy));
          if (shape.band) { to.save(); to.beginPath(); to.rect(shape.x - shape.w, shape.band[0], shape.w * 2, shape.band[1] - shape.band[0]); to.clip(); to.fill(path); to.restore(); } else if (line) to.stroke(path); else to.fill(path, shape.rule);
        };
        paint.fillStyle = ground; paint.fillRect(0, 0, wide, tall);
        paint.fillStyle = ink; paint.strokeStyle = ink; paint.lineWidth = line;
        if (light === 'glow') {
          each((shape, path, dx, dy) => lay(paint, shape, path, dx, dy, 0, 0));
          paint.setTransform(sharp, 0, 0, sharp, 0, 0);
          if (!over || !glow || !dt) return;
          const idleX = 0.5 + 0.42 * Math.sin(time * 0.31), idleY = 0.5 + 0.3 * Math.sin(time * 0.47 + 1);
          const cx = (idleX + (px - idleX) * power) * wide, cy = (idleY + (py - idleY) * power) * tall, round = Math.max(wide * reach * 1.6, 110), box = Math.ceil(round * 2 * sharp);
          if (over.width !== box) { over.width = box; over.height = box; }
          const ox = Math.round((cx - round) * sharp) / sharp, oy = Math.round((cy - round) * sharp) / sharp;
          glow.setTransform(1, 0, 0, 1, 0, 0); glow.globalCompositeOperation = 'source-over'; glow.clearRect(0, 0, box, box);
          if (litGround) { glow.fillStyle = litGround; glow.fillRect(0, 0, box, box); }
          glow.fillStyle = lit; glow.strokeStyle = lit; glow.lineWidth = line;
          each((shape, path, dx, dy) => { const l = (shape.x - shape.w / 2 + dx) * scale - ox, t = (shape.y - shape.h / 2 + dy) * scale - oy; if (l < round * 2 && t < round * 2 && l + shape.w * scale > 0 && t + shape.h * scale > 0) lay(glow, shape, path, dx, dy, ox, oy); });
          glow.setTransform(1, 0, 0, 1, 0, 0); glow.globalCompositeOperation = 'destination-in';
          const fade = glow.createRadialGradient(box / 2, box / 2, 0, box / 2, box / 2, box / 2);
          fade.addColorStop(0, '#000'); fade.addColorStop(0.45, 'rgb(0 0 0/.85)'); fade.addColorStop(1, 'rgb(0 0 0/0)');
          glow.fillStyle = fade; glow.fillRect(0, 0, box, box);
          paint.drawImage(over, ox, oy, box / sharp, box / sharp);
          return;
        }
        const wave = ((time * 0.17) % 1.9) - 0.4, aspect = tall / wide;
        each((shape, path, dx, dy) => {
          const mx = shape.mx ?? shape.x, my = shape.my ?? shape.y, u = ((mx + dx) * scale) / wide, v = ((my + dy) * scale) / wide;
          const idle = dt ? Math.exp(-(((u + v * 0.3 - wave) / 0.13) ** 2)) * (1 - power) : 0;
          const near = Math.exp(-(((u - px) ** 2 + (v - py * aspect) ** 2) / reach ** 2)) * power, on = Math.max(idle, near);
          paint.fillStyle = inks[Math.round(on * STEPS)]; paint.strokeStyle = paint.fillStyle;
          if (on < 0.01 || (!lift && !grow && !shape.star)) { lay(paint, shape, path, dx, dy, 0, 0); return; }
          // Rise together, or grow from the middle. Stars turn a quarter as they light.
          const size = 1 + on * (shape.star ? 0.5 : grow), turn = shape.star ? on * Math.PI * 0.5 : 0, k = sharp * scale;
          paint.setTransform(sharp, 0, 0, sharp, 0, 0);
          const cos = Math.cos(turn) * size * k, sin = Math.sin(turn) * size * k, X = sharp * (shape.x + dx) * scale, Y = sharp * (shape.y + dy - lift * on) * scale;
          paint.setTransform(cos, sin, -sin, cos, X - shape.x * cos + shape.y * sin, Y - shape.x * sin - shape.y * cos);
          paint.fill(path, shape.rule);
        });
        paint.setTransform(sharp, 0, 0, sharp, 0, 0);
      };
    }} />
  );
}
