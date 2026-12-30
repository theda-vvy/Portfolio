/** Mono position marker, e.g. 02 / 05. The value re-animates when it changes. */
export function Counter({ value, total, label }: { value: number; total: number; label?: string }) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <span className="counter">
      <span className="sr-only">{label ?? `${value} of ${total}`}</span>
      <span className="counter-value" aria-hidden="true"><span key={value}>{pad(value)}</span></span>
      <span aria-hidden="true">/</span>
      <span aria-hidden="true">{pad(total)}</span>
    </span>
  );
}
