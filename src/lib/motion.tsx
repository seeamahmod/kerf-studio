import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "expo.out", duration: 1.2 });

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Smooth scroll: Lenis runs on the GSAP ticker, so ScrollTrigger and the scroll position never drift apart. */

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1.1, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* Scroll effects set in the markup. The names follow the hints on the Figma layers.
 *
 *  data-parallax="0.3"   photo drifts inside its frame, 0 = still, 1 = most
 *  data-scale            photo settles from slightly zoomed in to its real size
 *  data-reveal           fades and rises once
 *  data-stagger          the same for each child, one after another
 *  data-count            number counts up once
 */

const each = (root: HTMLElement, name: string, run: (el: HTMLElement) => void) => root.querySelectorAll<HTMLElement>(`[${name}]`).forEach(run);

function setup(root: HTMLElement) {
  each(root, "data-parallax", (frame) => {
    const travel = 12 * Number(frame.dataset.parallax);
    gsap.fromTo(
      frame.querySelectorAll("img"),
      { yPercent: -travel / 2, scale: 1 + travel / 100 },
      { yPercent: travel / 2, scale: 1 + travel / 100, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
  each(root, "data-scale", (frame) => {
    gsap.fromTo(
      frame.querySelectorAll("img"),
      { scale: 1.1 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "center center", scrub: true } },
    );
  });
  each(root, "data-reveal", (el) => {
    gsap.from(el, { y: 40, opacity: 0, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  });
  each(root, "data-stagger", (el) => {
    gsap.from(el.children, { y: 40, opacity: 0, stagger: 0.1, clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
  each(root, "data-count", (el) => {
    const match = el.textContent!.match(/^(\D*)(\d+)(.*)$/);
    if (!match) return;
    const [text, before, target, after] = match;
    const now = { value: 0 };
    el.setAttribute("aria-label", text);
    gsap.to(now, {
      value: Number(target),
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = before + Math.round(now.value) + after;
      },
    });
  });
}

/** Wires every effect inside `root`, again after each route change. */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const context = gsap.context(() => setup(root), root);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => context.revert();
  }, [rootRef, key]);
}
