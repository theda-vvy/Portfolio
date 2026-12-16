'use client';
import { useSyncExternalStore } from 'react';

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Lagos',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}
// Snapshot changes once a second, so React re-renders only when the time does.
const getSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

/** Live local time in Lagos. Renders the city alone on the server, to avoid a hydration mismatch. */
export function LagosClock() {
  const second = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (second === null) return <span className="lagos-clock">Lagos</span>;
  const [hours, minutes, seconds] = format.format(new Date(second * 1000)).split(':');
  return (
    <span className="lagos-clock" data-tick={Number(seconds) % 2 ? 'odd' : 'even'}>
      <span className="sr-only">Local time in Lagos: {hours}:{minutes}</span>
      <span aria-hidden="true">Lagos {hours}:{minutes}<span className="clock-seconds">:{seconds}</span></span>
    </span>
  );
}
