/* oxlint-disable next/no-img-element -- Pre-sized static assets. */
import { DrawnFigure } from '@/components/sheet';
import { schleppMark } from '@/lib/schlepp-marks';
import type { Musing } from '@/lib/musings';

/** Widths as a share of the sheet; each is the first divided by its scale. */
const scales = [1, 4, 10, 20];

function MarkAtScales() {
  return (
    <div className="mu-scales">
      <p className="sr-only">The Schlepp mark drawn large, then at a quarter, a tenth and a twentieth of that size.</p>
      {scales.map((scale) => (
        <div key={scale} aria-hidden="true" style={{ '--scale': scale } as React.CSSProperties}>
          <svg viewBox={schleppMark.viewBox}><path d={schleppMark.d} fill="currentColor" /></svg>
          <span className="meta">1:{scale}</span>
        </div>
      ))}
    </div>
  );
}

const nabata = [
  { src: '/projects/nabata/identity', width: 1350, height: 1215, alt: 'The Nabata mark and wordmark on cream, pink, grey and pale green.' },
  { src: '/projects/nabata/fold', width: 1635, height: 1688, alt: 'The Nabata fold: a looping red line, and the pattern it makes.' },
];
const pair = [
  { src: '/projects/nabata/editorial', width: 2000, height: 1125, alt: 'A Nabata editorial booklet in pale green and pink, with plenty of space around the clothing.' },
  { src: '/projects/punchin/posters', width: 2000, height: 1125, alt: 'Two Punchin’ posters with a grinning sun mascot, in blue and cream.' },
];

export function MusingFigure({ figure, no }: { figure: Musing['figures'][number]; no: string }) {
  const caption = <>Fig. {no} · {figure.caption}</>;
  if (figure.kind === 'sizes') return <DrawnFigure caption={caption}><MarkAtScales /></DrawnFigure>;
  const pictures = figure.kind === 'pair' ? pair : nabata;
  return (
    <DrawnFigure caption={caption}>
      <div className="mu-pair" style={{ '--shape': figure.kind === 'pair' ? '16 / 9' : '1' } as React.CSSProperties}>
        {pictures.map(({ src, width, height, alt }) => (
          <img key={src} src={`${src}.webp`} srcSet={`${src}-960.webp ${Math.min(960, width)}w, ${src}.webp ${width}w`} sizes="(max-width: 900px) 50vw, 33vw" alt={alt} width={width} height={height} loading="lazy" decoding="async" />
        ))}
      </div>
    </DrawnFigure>
  );
}
