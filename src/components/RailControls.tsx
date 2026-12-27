import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

type Props = { index: number; visible: number; count: number; start: boolean; end: boolean; move: (step: 1 | -1) => void; what: string; className?: string };

const two = (n: number) => String(n).padStart(2, "0");
const arrow = "grid size-13 place-items-center rounded-field transition-colors duration-300 disabled:cursor-default";
/* The usable direction is dark, as in the design; an arrow with nowhere to go is sand. */
const tone = (off: boolean) => (off ? "bg-sand text-ink" : "bg-ink text-white hover:bg-moss");

export function RailControls({ index, visible, count, start, end, move, what, className = "" }: Props) {
  const last = Math.min(count, index + visible);
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <p aria-live="polite" className="t-small font-medium text-stone tabular-nums">
        <span className="sr-only">{what} </span>
        {two(index + 1)}
        {visible > 1 && ` to ${two(last)}`} / {two(count)}
      </p>
      <button type="button" aria-label={`Previous ${what.toLowerCase()}`} disabled={start} onClick={() => move(-1)} className={`${arrow} ${tone(start)}`}>
        <ArrowLeftIcon size={20} />
      </button>
      <button type="button" aria-label={`Next ${what.toLowerCase()}`} disabled={end} onClick={() => move(1)} className={`${arrow} ${tone(end)}`}>
        <ArrowRightIcon size={20} />
      </button>
    </div>
  );
}
