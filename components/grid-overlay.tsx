'use client';
import { useEffect } from 'react';

/**
 * Design review aid for preview builds: Shift+G (or ?grid in the URL) shows
 * the 12-column grid (4 on phones) over the page. Never rendered in the public build.
 */
export function GridOverlay() {
  useEffect(() => {
    const root = document.documentElement;
    if (new URLSearchParams(window.location.search).has('grid')) root.dataset.grid = 'on';
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, [contenteditable="true"]')) return;
      if (event.shiftKey && event.key.toLowerCase() === 'g') {
        root.dataset.grid = root.dataset.grid === 'on' ? 'off' : 'on';
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      delete root.dataset.grid;
    };
  }, []);
  return null;
}
