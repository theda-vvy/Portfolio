'use client';
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { useEffect, useRef, useState } from 'react';
import { LinkArrow } from '@/components/link-arrow';
import { createInk, halftone, type Dots } from './ink-dots';

type Project = { slug: string; title: string };
type Phase = 'name' | 'out' | 'project' | 'back';

/** Cut-out pictures the dots can draw, in public/hero. A project without one is skipped. */
const drawn = new Set(['tiva', 'aplomb', 'roll', 'schlepp', 'umoja']);
const LENGTH: Record<Phase, number> = { name: 3600, out: 1900, project: 3400, back: 1900 };
const GATHER = 2000;
const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));

/**
 * The name, printed in dots of ink. It gathers on arrival, then comes apart and the same dots draw one
 * project after another, returning to the name each time. The cursor parts the ink. The solid name is
 * real text on top of the dots, so it stays sharp, and it is all there is without WebGL or with reduced
 * motion.
 */
export function HeroName({ name, projects }: { name: string; projects: Project[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const cross = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const held = useRef(false);
  const [paused, setPaused] = useState(false);
  const [shown, setShown] = useState<{ project: Project; on: boolean } | null>(null);
  const list = useRef(projects.filter(({ slug }) => drawn.has(slug)));

  useEffect(() => {
    const area = stage.current, text = word.current, mark = cross.current, holder = host.current;
    if (!area || !text || !mark || !holder) return;
    const works = list.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !works.length) { area.dataset.ink = 'off'; return; }

    const count = window.innerWidth < 700 ? 5200 : 9000;
    const canvas = document.createElement('canvas');
    const css = getComputedStyle(area);
    const ink = createInk(canvas, count, css.getPropertyValue('--foreground').trim() || '#211b17', css.getPropertyValue('--accent').trim() || '#2a3bd1');
    if (!ink) { area.dataset.ink = 'off'; return; }
    holder.appendChild(canvas);

    let gone = false, ready = false, frame = 0, last = 0;
    let width = 0, height = 0;
    let phase: Phase = 'name', spent = 0, clock = 0, turn = 0, gather = 1;
    let visible = true, played = 0, moved = 0, onFoot = false;
    const pointer = { x: 0, y: 0, toX: 0, toY: 0, press: 0, on: false };
    let box = { left: 0, top: 0, width: 1 };
    const pictures = new Map<string, HTMLImageElement>();
    const cache = new Map<string, Dots>();

    const at = (index: number) => works[index % works.length];
    const load = (index: number) => {
      const { slug } = at(index);
      const known = pictures.get(slug);
      if (known) return known;
      const picture = new Image();
      picture.src = `/hero/${slug}.webp`;
      pictures.set(slug, picture);
      return picture;
    };
    /** Puts the next project's dots on the GPU. False while its picture is still loading. */
    const arm = (index: number) => {
      const { slug } = at(index);
      const picture = load(index);
      if (!picture.complete || !picture.naturalWidth) return false;
      let dots = cache.get(slug);
      if (!dots) {
        const room = Math.min(1, (width * (width < 700 ? 0.86 : 0.6)) / picture.naturalWidth, (height - 150) / picture.naturalHeight);
        const fit = Math.max(room, Math.min((width * 0.5) / picture.naturalWidth, (height - 150) / picture.naturalHeight));
        const w = picture.naturalWidth * fit, h = picture.naturalHeight * fit;
        dots = halftone((context) => context.drawImage(picture, 0, 0, w, h), w, h, count, { solid: false });
        for (let i = 0; i < count; i++) { dots.place[i * 3] += (width - w) / 2; dots.place[i * 3 + 1] += (height - h) / 2 - 8; }
        cache.set(slug, dots);
      }
      ink.setProject(dots);
      return true;
    };
    let armed = -1;

    const measure = () => {
      const outer = area.getBoundingClientRect();
      if (outer.width === width && outer.height === height) return;
      width = outer.width; height = outer.height;
      const inner = text.getBoundingClientRect();
      box = { left: inner.left - outer.left, top: inner.top - outer.top, width: inner.width };
      const size = parseFloat(getComputedStyle(text).fontSize);
      const letters = Array.from(text.querySelectorAll<HTMLElement>('[data-l]')).map((letter) => {
        const r = letter.getBoundingClientRect();
        return { char: letter.textContent ?? '', x: r.left - inner.left, y: r.top - inner.top, h: r.height };
      });
      const dots = halftone((context) => {
        context.font = `480 ${size}px "Grenze Gotisch"`;
        context.textBaseline = 'alphabetic';
        letters.forEach(({ char, x, y, h }) => {
          const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = context.measureText(char);
          context.fillText(char, x, y + (h - up - down) / 2 + up);
        });
      }, inner.width, inner.height, count, { solid: true });
      for (let i = 0; i < count; i++) { dots.place[i * 3] += box.left; dots.place[i * 3 + 1] += box.top; }
      ink.resize(width, height);
      ink.setName(dots);
      cache.clear();
      armed = -1;
      if (phase !== 'name' && arm(played)) armed = played;
    };

    const enter = (next: Phase) => {
      phase = next; spent = 0;
      if (next === 'out') setShown({ project: at(played), on: false });
      if (next === 'project') setShown({ project: at(played), on: true });
      if (next === 'back') setShown((now) => now && { ...now, on: false });
      if (next === 'name') played++;
      area.dataset.showing = next === 'project' ? 'project' : 'name';
    };

    const tick = (now: number) => {
      frame = 0;
      if (gone || !visible || document.hidden) { last = 0; return; }
      const passed = Math.min(48, last ? now - last : 16);
      last = now;
      clock += passed / 1000;

      const scrolled = clamp(window.scrollY / (window.innerHeight * 0.75));
      if (gather > 0) gather = Math.max(0, gather - passed / GATHER);
      else if (phase === 'out' || phase === 'back') spent += passed;
      // Time stands still while someone is reading, playing with the ink, or has scrolled on.
      else if (!held.current && !onFoot && document.activeElement !== link.current && scrolled < 0.05 && !(phase === 'name' && pointer.on && pointer.press > 0.05 && now - moved < 1500)) spent += passed;

      if (phase === 'name' && armed !== played && gather === 0 && arm(played)) armed = played;
      if (spent >= LENGTH[phase] && (phase !== 'name' || armed === played)) enter(({ name: 'out', out: 'project', project: 'back', back: 'name' } as const)[phase]);

      const part = clamp(spent / LENGTH[phase]);
      turn = phase === 'name' ? 0 : phase === 'out' ? part : phase === 'project' ? 1 : 1 + part;
      const ease = 1 - Math.exp(-passed / 70);
      pointer.x += (pointer.toX - pointer.x) * ease;
      pointer.y += (pointer.toY - pointer.y) * ease;
      pointer.press += ((pointer.on ? 1 : 0) - pointer.press) * (1 - Math.exp(-passed / (pointer.on ? 160 : 320)));
      if (pointer.press < 0.002) pointer.press = 0;

      const loose = Math.max(gather, scrolled);
      const reach = clamp(width * 0.075, 34, 105);
      const still = phase === 'name' && !pointer.press && !loose;
      // Solid ink sits over the dots wherever they are at rest in the name.
      canvas.style.opacity = still ? '0' : '1';
      const solid = clamp(1 - loose / 0.07);
      text.style.opacity = phase === 'project' ? '0' : String(solid);
      if (still || phase === 'project') delete text.dataset.cut;
      else {
        text.dataset.cut = '';
        text.style.setProperty('--mx', `${pointer.x - box.left}px`);
        text.style.setProperty('--my', `${pointer.y - box.top}px`);
        text.style.setProperty('--hole', `${pointer.press * reach * 1.7}px`);
        const front = phase === 'out' ? (part - 0.06) / 0.41 : phase === 'back' ? (part - 0.57) / 0.41 : 0;
        text.style.setProperty('--front', `${clamp(front, -0.1, 1.1) * 100}%`);
        text.style.setProperty('--left', phase === 'out' ? 'transparent' : '#000');
        text.style.setProperty('--right', phase === 'back' ? 'transparent' : '#000');
      }
      if (!still) ink.draw({ mix: turn, time: clock, press: pointer.press, loose, reach, scale: clamp(width * 0.12, 46, 170), solid, pointer: [pointer.x, pointer.y] });
      frame = window.requestAnimationFrame(tick);
    };
    const run = () => { if (!frame && ready && !gone) frame = window.requestAnimationFrame(tick); };

    const follow = (event: PointerEvent) => {
      const outer = area.getBoundingClientRect();
      pointer.toX = event.clientX - outer.left;
      pointer.toY = event.clientY - outer.top;
      if (!pointer.on && pointer.press < 0.05) { pointer.x = pointer.toX; pointer.y = pointer.toY; }
      onFoot = event.pointerType !== 'touch' && !!(event.target as Element).closest('.hx-now');
      pointer.on = !(event.target as Element).closest('.hx-foot');
      moved = performance.now();
      if (event.pointerType === 'touch') return;
      area.dataset.pointer = pointer.on ? 'on' : 'off';
      mark.style.transform = `translate(${pointer.toX}px, ${pointer.toY}px)`;
      const pad = (value: number) => String(Math.round(value)).padStart(4, '0');
      mark.dataset.read = phase === 'project' ? `Open ${at(played).title}` : `x ${pad(pointer.toX)}  y ${pad(pointer.toY)}`;
    };
    const leave = () => { pointer.on = false; onFoot = false; area.dataset.pointer = 'off'; };
    // Clicking the name moves on to a project; clicking a project opens it.
    const press = (event: MouseEvent) => {
      if ((event.target as Element).closest('.hx-foot') || gather > 0) return;
      if (phase === 'project') link.current?.click();
      else if (phase === 'name') spent = LENGTH.name;
    };
    const wake = () => { if (!document.hidden) run(); };
    const lost = (event: Event) => {
      event.preventDefault();
      gone = true;
      window.cancelAnimationFrame(frame);
      canvas.remove();
      delete text.dataset.cut;
      text.style.opacity = '';
      setShown(null);
      area.dataset.ink = 'off';
      area.dataset.showing = 'name';
    };

    const sizes = new ResizeObserver(() => { if (ready) measure(); });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) run(); });
    const start = () => {
      if (gone) return;
      // A slow connection may already be showing the solid name; do not take it away again.
      if (getComputedStyle(text).opacity === '1') gather = 0;
      measure();
      ready = true;
      area.dataset.ink = 'on';
      works.forEach((_, index) => load(index));
      run();
    };
    document.fonts.load('480 100px "Grenze Gotisch"', name).then(start, start);
    sizes.observe(area);
    seen.observe(area);
    area.addEventListener('pointermove', follow);
    area.addEventListener('pointerdown', follow);
    area.addEventListener('pointerleave', leave);
    area.addEventListener('pointercancel', leave);
    area.addEventListener('click', press);
    document.addEventListener('visibilitychange', wake);
    canvas.addEventListener('webglcontextlost', lost);
    return () => {
      gone = true;
      window.cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      area.removeEventListener('pointermove', follow);
      area.removeEventListener('pointerdown', follow);
      area.removeEventListener('pointerleave', leave);
      area.removeEventListener('pointercancel', leave);
      area.removeEventListener('click', press);
      document.removeEventListener('visibilitychange', wake);
      canvas.removeEventListener('webglcontextlost', lost);
      ink.destroy();
      canvas.remove();
    };
  }, [name]);

  const toggle = () => { held.current = !held.current; setPaused(held.current); };

  return (
    <div ref={stage} className="hx-stage" data-pointer="off">
      <div ref={host} className="hx-ink" aria-hidden="true" />
      <span ref={word} className="hx-name" aria-hidden="true">
        {Array.from(name).map((char, index) => (
          <span key={index} data-l className={char === ' ' ? 'hx-space' : undefined}>{char === ' ' ? '\u00a0' : char}</span>
        ))}
      </span>
      <div ref={cross} className="hx-cross" aria-hidden="true" data-read="" />
      <div className="hx-foot meta">
        <a ref={link} className="hx-now" data-on={shown?.on ?? false} href={shown ? `/work/${shown.project.slug}` : '#work'}>
          {shown?.project.title ?? 'Work'}, case study <span aria-hidden="true"><LinkArrow /></span>
        </a>
        <button type="button" className="hx-pause" onClick={toggle} aria-label={paused ? 'Play the name animation' : 'Pause the name animation'}>{paused ? 'Play' : 'Pause'}</button>
      </div>
    </div>
  );
}
