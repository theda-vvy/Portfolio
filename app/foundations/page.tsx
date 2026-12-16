/* oxlint-disable next/no-img-element -- Static review page; images are pre-sized repo assets. */
import { notFound } from 'next/navigation';
import { isPreviewBuild } from '@/lib/portfolio';
import { Counter } from '@/components/motion/counter';
import { LagosClock } from '@/components/lagos-clock';

// Preview-only review page for Stage 1. Never built into the public site.
export const metadata = { title: 'Foundations', robots: { index: false, follow: false } };

const swatches = [
  ['Warm white', '--paper', '#F6F5F1'],
  ['Ink', '--ink', '#211B17'],
  ['Soft grey', '--soft-grey', '#E8E6E1'],
  ['Stone', '--stone', '#B9B5AD'],
  ['Charcoal', '--charcoal', '#1C1B19'],
  ['Accent (provisional)', '--accent', '#2A3BD1'],
];

export default function FoundationsPage() {
  if (!isPreviewBuild) notFound();
  return (
    <main id="main" className="foundations-page">
      <header className="grid-12 fd-intro">
        <p className="meta meta-upper span-full">Stage 1 · Foundations · Preview only</p>
        <h1 className="statement span-1-9" data-motion="rise">
          <span style={{ '--i': 0 } as React.CSSProperties}>From what a business stands for</span>
          <span style={{ '--i': 1 } as React.CSSProperties}>to what people see, hold</span>
          <span style={{ '--i': 2 } as React.CSSProperties}><em>and experience.</em></span>
        </h1>
      </header>

      <section className="grid-12 fd-section" aria-labelledby="fd-colour">
        <h2 id="fd-colour" className="meta meta-upper span-full">01 · Colour</h2>
        <ul className="fd-swatches span-full">
          {swatches.map(([name, token, hex], i) => (
            <li key={token} data-motion="fade" style={{ '--i': i } as React.CSSProperties}>
              <span className="fd-chip" style={{ background: `var(${token})` }} />
              <span>{name}</span>
              <span className="meta">{hex}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid-12 fd-section" aria-labelledby="fd-type">
        <h2 id="fd-type" className="meta meta-upper span-full">02 · Type</h2>
        <div className="span-full fd-type">
          <p className="statement">Good design begins with <em>understanding.</em></p>
          <p className="meta">Newsreader · statements, titles, quotes</p>
          <p className="fd-body">I take things apart to understand how they work, then shape how they look, feel and create value. Inter Tight carries body copy, navigation and captions.</p>
          <p className="meta">Inter Tight · body and interface</p>
          <p className="meta meta-upper">01 · Brand identity · 2025 · <LagosClock /></p>
          <p className="meta">JetBrains Mono · meta, index numbers, years, the clock</p>
        </div>
      </section>

      <section className="fd-section" aria-labelledby="fd-grid">
        <h2 id="fd-grid" className="meta meta-upper grid-12"><span className="span-full">03 · Grid · 12 columns</span></h2>
        <div className="grid-12 fd-grid-demo" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <span key={i} className="meta">{String(i + 1).padStart(2, '0')}</span>)}
        </div>
      </section>

      <section className="grid-12 fd-section" aria-labelledby="fd-motion">
        <h2 id="fd-motion" className="meta meta-upper span-full">04 · Motion building blocks</h2>

        <div className="fd-demo span-full">
          <p className="meta">Wipe · image revealed upward, settling from a slight zoom</p>
          <figure className="fd-figure" data-motion="wipe"><img src="/projects/schlepp/hero.webp" alt="Schlepp billboard beside a warmly lit property." width={1600} height={900} /></figure>
        </div>

        <div className="fd-demo span-full">
          <p className="meta">Rise · text arrives line by line</p>
          <p className="fd-rise" data-motion="rise">
            <span style={{ '--i': 0 } as React.CSSProperties}>Different problems.</span>
            <span style={{ '--i': 1 } as React.CSSProperties}>One way of thinking.</span>
          </p>
        </div>

        <div className="fd-demo span-full">
          <p className="meta">Hairline · a rule that draws across, for progress and connection</p>
          <span data-motion="hairline" />
          <span data-motion="hairline" style={{ '--i': 3 } as React.CSSProperties} />
        </div>

        <div className="fd-demo span-full">
          <p className="meta">Assemble · parts move together into a whole (the exploded view)</p>
          <div className="fd-assemble" data-motion="assemble">
            <img src="/projects/schlepp/process/previous-logo.webp" alt="" style={{ '--from-x': '-18%', '--from-y': '-12%', '--from-r': '-4deg', '--i': 0 } as React.CSSProperties} />
            <img src="/projects/schlepp/updated/17-logo-lockups.webp" alt="" style={{ '--from-x': '16%', '--from-y': '-10%', '--from-r': '3deg', '--i': 1 } as React.CSSProperties} />
            <img src="/projects/schlepp/updated/23-colour-palette.webp" alt="" style={{ '--from-x': '-14%', '--from-y': '14%', '--from-r': '2deg', '--i': 2 } as React.CSSProperties} />
            <img src="/projects/schlepp/updated/19-logo-on-grounds.webp" alt="" style={{ '--from-x': '18%', '--from-y': '12%', '--from-r': '-3deg', '--i': 3 } as React.CSSProperties} />
          </div>
        </div>

        <div className="fd-demo span-full">
          <p className="meta">Drift · the image moves slightly slower than the page</p>
          <figure className="fd-figure fd-drift"><img data-drift src="/projects/wattflex/hero.webp" alt="WATTFLEX brand application." width={1600} height={900} /></figure>
        </div>

        <div className="fd-demo span-full">
          <p className="meta">Counter · position in a sequence</p>
          <Counter value={2} total={5} />
        </div>
      </section>
    </main>
  );
}
