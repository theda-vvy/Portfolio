'use client';
import { useSyncExternalStore } from 'react';

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Lagos',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 15000);
  return () => window.clearInterval(timer);
}
// Snapshot changes once a minute, so React re-renders only when the time does.
const getSnapshot = () => Math.floor(Date.now() / 60000);
const getServerSnapshot = () => null;

/** Live local time in Lagos. Renders the city alone on the server, to avoid a hydration mismatch. */
export function LagosClock() {
  const minute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (minute === null) return <span className="lagos-clock">Lagos</span>;
  const [hours, minutes] = format.format(new Date(minute * 60000)).split(':');
  return (
    <span className="lagos-clock">
      <span className="sr-only">Local time in Lagos: {hours}:{minutes} WAT</span>
      <span aria-hidden="true">Lagos {hours}:{minutes} WAT</span>
    </span>
  );
}
