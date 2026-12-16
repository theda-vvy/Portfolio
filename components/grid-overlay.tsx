'use client';
import { useEffect, useState } from 'react';

const families = [
  { id: 'instrument', label: 'Instrument Sans' },
  { id: 'schibsted', label: 'Schibsted Grotesk' },
  { id: 'geist', label: 'Geist' },
  { id: 'host', label: 'Host Grotesk' },
] as const;

type FamilyId = (typeof families)[number]['id'];
const storageKey = 'design-review';

function readSaved(): { family: FamilyId; grid: boolean } {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? '{}');
    const family = families.some((item) => item.id === saved.family) ? saved.family : 'instrument';
    return { family, grid: new URLSearchParams(window.location.search).has('grid') || saved.grid === true };
  } catch {
    return { family: 'instrument', grid: false };
  }
}

/**
 * Design review panel: switch the typeface across the whole site and show the
 * 12-column grid (Shift+G). Choices persist per browser. It appears on local
 * development and on Cloudflare branch previews (*.workers.dev), never on the
 * production domain.
 */
const reviewHost = (host: string) => host === 'localhost' || host === '127.0.0.1' || host.endsWith('.workers.dev');

export function GridOverlay() {
  const [state, setState] = useState<{ family: FamilyId; grid: boolean } | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!reviewHost(window.location.hostname)) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, [contenteditable="true"]')) return;
      if (event.shiftKey && event.key.toLowerCase() === 'g') setState((current) => (current ? { ...current, grid: !current.grid } : current));
    };
    window.addEventListener('keydown', onKey);
    const frame = window.requestAnimationFrame(() => {
      setState(readSaved());
      setOpen(window.matchMedia('(min-width: 701px)').matches);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!state) return;
    const root = document.documentElement;
    root.dataset.family = state.family;
    root.dataset.grid = state.grid ? 'on' : 'off';
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state]);

  if (!state) return null;
  return (
    <aside className="design-panel" aria-label="Design review" data-open={open}>
      <button type="button" className="design-panel-toggle meta" aria-expanded={open} onClick={() => setOpen(!open)}>
        Design review
      </button>
      {open && (
        <div className="design-panel-body">
          <fieldset>
            <legend className="meta">Typeface</legend>
            {families.map((item) => (
              <label key={item.id} style={{ fontFamily: `'${item.label}'` }}>
                <input type="radio" name="design-family" checked={state.family === item.id} onChange={() => setState({ ...state, family: item.id })} />
                {item.label}
              </label>
            ))}
          </fieldset>
          <label className="design-panel-grid">
            <input type="checkbox" checked={state.grid} onChange={() => setState({ ...state, grid: !state.grid })} />
            Show grid <span className="meta">Shift+G</span>
          </label>
        </div>
      )}
    </aside>
  );
}
