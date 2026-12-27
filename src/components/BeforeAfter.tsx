import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import type { PhotoName } from "../data/photos";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { DragIcon } from "./icons";
import { Photo } from "./Photo";

type Side = { photo: PhotoName; alt: string; label: string; detail: string };
type Props = { before: Side; after: Side; sizes: string; className: string; priority?: boolean; children?: ReactNode };

const keys: Record<string, (now: number) => number> = {
  ArrowLeft: (n) => n - 5,
  ArrowDown: (n) => n - 5,
  ArrowRight: (n) => n + 5,
  ArrowUp: (n) => n + 5,
  PageDown: (n) => n - 20,
  PageUp: (n) => n + 20,
  Home: () => 0,
  End: () => 100,
};

/** Two photos of the same place with a line to drag between them. A vertical swipe still scrolls the page. */
export function BeforeAfter({ before, after, sizes, className, priority, children }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; live: boolean } | null>(null);
  const hint = useRef<gsap.core.Timeline | null>(null);
  const [position, setPosition] = useState(50);

  // One small, slow move so people see that the line can be dragged.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const at = { value: 50 };
    const show = () => setPosition(at.value);
    hint.current = gsap
      .timeline({ delay: 0.9, scrollTrigger: { trigger: frame.current, start: "top 85%", once: true } })
      .to(at, { value: 57, duration: 1.3, ease: "sine.inOut", onUpdate: show })
      .to(at, { value: 45, duration: 1.8, ease: "sine.inOut", onUpdate: show })
      .to(at, { value: 50, duration: 1.2, ease: "sine.inOut", onUpdate: show });
    return () => {
      hint.current?.scrollTrigger?.kill();
      hint.current?.kill();
    };
  }, []);

  const place = (value: number) => {
    hint.current?.kill();
    setPosition(Math.min(100, Math.max(0, value)));
  };
  const follow = (e: PointerEvent) => {
    const box = frame.current!.getBoundingClientRect();
    place(((e.clientX - box.left) / box.width) * 100);
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("a")) return;
    const live = e.pointerType === "mouse";
    drag.current = { x: e.clientX, live };
    if (live) {
      e.currentTarget.setPointerCapture(e.pointerId);
      follow(e);
    }
  };
  const onMove = (e: PointerEvent) => {
    if (!drag.current) return;
    if (!drag.current.live && Math.abs(e.clientX - drag.current.x) > 6) {
      drag.current.live = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (drag.current.live) follow(e);
  };
  const stop = () => {
    drag.current = null;
  };
  const onKey = (e: KeyboardEvent) => {
    if (!keys[e.key]) return;
    e.preventDefault();
    place(keys[e.key](Math.round(position)));
  };

  return (
    <div
      ref={frame}
      data-parallax="0.3"
      className={`relative cursor-ew-resize touch-pan-y overflow-hidden rounded-panel select-none [&_img]:pointer-events-none ${className}`}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <Photo name={after.photo} alt={after.alt} sizes={sizes} priority={priority} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Photo name={before.photo} alt={before.alt} sizes={sizes} priority={priority} />
      </div>
      <Label side={before} className="left-4 lg:left-6" hidden={position < 16} />
      <Label side={after} className="right-4 lg:right-6" hidden={position > 84} />
      <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${position}%` }}>
        <button
          type="button"
          role="slider"
          aria-label="Compare before and after"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)} percent before, ${100 - Math.round(position)} percent after`}
          onKeyDown={onKey}
          className="absolute top-1/2 left-0 grid size-13 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-white text-ink shadow-[0_8px_24px_rgb(0_0_0/0.16)] lg:size-16"
        >
          <DragIcon size={24} />
        </button>
      </div>
      {children}
    </div>
  );
}

const Label = ({ side, className, hidden }: { side: Side; className: string; hidden: boolean }) => (
  <p className={`t-small pointer-events-none absolute top-4 flex h-[38px] items-center rounded-chip border border-white/30 bg-stone/45 px-3.5 font-medium text-white backdrop-blur-[10px] transition-opacity duration-300 lg:top-6 ${hidden ? "opacity-0" : ""} ${className}`}>
    {side.label}
    <span className="hidden whitespace-pre sm:inline"> · {side.detail}</span>
  </p>
);
