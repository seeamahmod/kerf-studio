import { useEffect, useId, useRef, useState } from "react";
import { plans, type Plan, type PlanName } from "../data/plans";
import { prefersReducedMotion, ScrollTrigger } from "../lib/motion";
import { clock, patch, sunHeight, type Season } from "../lib/sun";

const FIRST = 8.5;
const LAST = 15.5;
const WALL = 0.24;

const seasons: { value: Season; label: string }[] = [
  { value: "winter", label: "June" },
  { value: "summer", label: "December" },
];

/** A floor plan that opens its rear wall, then lets one day of sun cross the rooms. The scroll drives it until the reader takes over. */
export function SunPlan({ name, title, className = "" }: { name: PlanName; title: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const byHand = useRef(false);
  const id = useId();
  const [hour, setHour] = useState(12);
  const [open, setOpen] = useState(1);
  const [season, setSeason] = useState<Season>("winter");
  const plan: Plan = plans[name];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const update = (progress: number) => {
      setOpen(Math.min(1, progress / 0.22));
      if (!byHand.current) setHour(FIRST + (LAST - FIRST) * Math.max(0, (progress - 0.15) / 0.85));
    };
    const trigger = ScrollTrigger.create({ trigger: root.current, start: "top 78%", end: "bottom 42%", onUpdate: (self) => update(self.progress), onRefresh: (self) => update(self.progress) });
    return () => trigger.kill();
  }, []);

  return (
    <figure ref={root} className={`flex flex-col gap-6 rounded-card bg-white p-5 md:p-8 ${className}`}>
      <Drawing plan={plan} hour={hour} open={open} season={season} label={`${title}: ${plan.level.toLowerCase()} plan, north at the top. Rooms: ${plan.rooms.map((r) => r.name.toLowerCase()).join(", ")}.`} />
      <figcaption className="flex flex-col gap-4 border-t border-ink/12 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="t-small text-stone">
            {plan.level}, north at the top. <Key className="bg-ink">Kept</Key> <Key className="bg-ochre">New</Key>
          </p>
          <div role="group" aria-label="Month" className="flex rounded-field bg-sand p-1">
            {seasons.map((s) => (
              <button key={s.value} type="button" aria-pressed={season === s.value} onClick={() => setSeason(s.value)} className={`t-small h-10 rounded-[9px] px-4 font-medium transition-colors duration-300 ${season === s.value ? "bg-ink text-white" : ""}`}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
          <label htmlFor={id} className="t-small shrink-0 whitespace-nowrap sm:w-44 font-medium tabular-nums">
            {clock(hour)}, sun at {sunHeight(hour, season)}°
          </label>
          <input
            id={id}
            type="range"
            min={FIRST}
            max={LAST}
            step={0.25}
            value={hour}
            aria-valuetext={`${clock(hour)}, sun ${sunHeight(hour, season)} degrees above the horizon`}
            onChange={(e) => {
              byHand.current = true;
              setHour(Number(e.target.value));
            }}
            className="h-11 w-full accent-ochre"
          />
        </div>
      </figcaption>
    </figure>
  );
}

const Key = ({ className, children }: { className: string; children: string }) => (
  <span className="mr-1 inline-flex items-center gap-1.5">
    <span className={`size-2.5 rounded-xs ${className}`} />
    {children}
  </span>
);

function Drawing({ plan, hour, open, season, label }: { plan: Plan; hour: number; open: number; season: Season; label: string }) {
  const id = useId();
  const x2 = Math.max(...plan.rooms.map((r) => r.x + r.w));
  const y1 = Math.min(...plan.rooms.map((r) => r.y));
  const y2 = Math.max(...plan.rooms.map((r) => r.y + r.h));
  const inside = plan.rooms.filter((r) => r.kind !== "out");
  const font = Math.max(0.36, x2 / 30, (y2 - y1) / 42);

  return (
    <svg role="img" aria-label={label} viewBox={`-0.4 ${y1 - 0.4} ${x2 + 0.8} ${y2 - y1 + 0.8}`} className="mx-auto max-h-[680px] w-full">
      {plan.rooms.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} className={r.kind === "out" ? "fill-[#eef0e8] stroke-lichen" : r.kind === "new" ? "fill-[#fbf8f3]" : "fill-[#f3f3f1]"} strokeWidth={0.05} strokeDasharray={r.kind === "out" ? "0.25 0.2" : undefined} />
      ))}
      {plan.openings.map((o, i) => {
        const light = patch(o, hour, season);
        const [x, y, w, h] = o.lit;
        return (
          <g key={i} opacity={open}>
            <clipPath id={`${id}-${i}`}>
              <rect x={x} y={y} width={w} height={h} />
            </clipPath>
            {light && <polygon points={light.map((p) => p.map((n) => n.toFixed(2)).join()).join(" ")} clipPath={`url(#${id}-${i})`} className="fill-[#f3c878]" opacity={0.85} />}
          </g>
        );
      })}
      {(["new", "old"] as const).flatMap((kind) =>
        inside.filter((r) => r.kind === kind).map((r, i) => <rect key={kind + i} x={r.x} y={r.y} width={r.w} height={r.h} fill="none" strokeWidth={WALL} className={kind === "new" ? "stroke-ochre" : "stroke-ink"} />),
      )}
      {plan.openings.map((o, i) => {
        const half = ((o.x2 - o.x1) / 2) * (1 - open);
        return (
          <g key={i}>
            <line x1={o.x1} x2={o.x2} y1={o.y} y2={o.y} strokeWidth={WALL + 0.06} className="stroke-white" />
            <line x1={o.x1} x2={o.x2} y1={o.y} y2={o.y} strokeWidth={0.05} className="stroke-ink" />
            <path d={`M${o.x1} ${o.y}h${half}M${o.x2} ${o.y}h${-half}`} strokeWidth={WALL} className="stroke-ink" />
          </g>
        );
      })}
      {plan.rooms.map((r, i) => {
        const upright = r.w < r.name.length * font * 0.56;
        const [cx, cy] = [r.x + r.w / 2, r.y + r.h / 2];
        return (
          <text key={i} x={cx} y={cy} fontSize={font} textAnchor="middle" dominantBaseline="central" transform={upright ? `rotate(-90 ${cx} ${cy})` : undefined} className={r.kind === "out" ? "fill-stone" : "fill-ink"}>
            {r.name}
          </text>
        );
      })}
      <path d={`M${x2 - 0.5} ${y1 + 1.2}v-0.85m-0.25 0.3l0.25 -0.35l0.25 0.35`} fill="none" strokeWidth={0.07} className="stroke-ink" />
      <text x={x2 - 1.05} y={y1 + 0.85} fontSize={font} textAnchor="middle" className="fill-ink">
        N
      </text>
    </svg>
  );
}
