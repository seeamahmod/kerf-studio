import { useEffect, useState, type RefObject } from "react";
import { prefersReducedMotion } from "./motion";

/** Scroll position at which each item stands on the left edge. */
function offsets(el: HTMLElement) {
  const edge = parseFloat(getComputedStyle(el).paddingLeft);
  return Array.from(el.children, (child) => (child as HTMLElement).offsetLeft - edge);
}

/** Position of a sideways list: which items lead, how many fit, and whether an end is reached. Follows swipes too. */
export function useRail(rail: RefObject<HTMLElement | null>, count: number) {
  const [state, setState] = useState({ index: 0, visible: 1, start: true, end: false });

  useEffect(() => {
    const el = rail.current!;
    const read = () => {
      const x = el.scrollLeft;
      const all = offsets(el);
      let index = 0;
      all.forEach((left, i) => {
        if (i < count && Math.abs(left - x) < Math.abs(all[index] - x)) index = i;
      });
      const first = el.children[index] as HTMLElement;
      const style = getComputedStyle(el);
      const inner = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const gap = parseFloat(style.columnGap);
      const visible = Math.max(1, Math.floor((inner + gap + 2) / (first.offsetWidth + gap)));
      const next = { index, visible, start: x < 8, end: index === count - 1 || x > el.scrollWidth - el.clientWidth - 8 };
      setState((now) => (JSON.stringify(now) === JSON.stringify(next) ? now : next));
    };
    read();
    const resize = new ResizeObserver(read);
    resize.observe(el);
    el.addEventListener("scroll", read, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", read);
    };
  }, [rail, count]);

  const move = (step: 1 | -1) => {
    const target = Math.min(count - 1, Math.max(0, state.index + step));
    rail.current!.scrollTo({ left: offsets(rail.current!)[target], behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  return { ...state, move };
}
