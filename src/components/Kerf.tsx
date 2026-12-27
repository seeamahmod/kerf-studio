import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";

/** The width a saw takes away: a cut runs along the edge between two sections, the edges part, light comes through, and it closes. */
export function Kerf() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const context = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 72%", once: true } })
        .fromTo("[data-gap]", { scaleX: 0, scaleY: 0.12, opacity: 1 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" })
        .to("[data-gap]", { scaleY: 1, duration: 0.7, ease: "power3.out" })
        .fromTo("[data-glow]", { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.9, ease: "power2.out" }, "<")
        .to("[data-glow]", { opacity: 0, duration: 1.2, ease: "power1.inOut" }, "+=0.35")
        .to("[data-gap]", { scaleY: 0, duration: 0.9, ease: "power3.inOut" }, "<0.3");
    }, root);
    return () => context.revert();
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none relative z-10 h-0">
      <div data-gap className="absolute inset-x-0 -top-1.5 h-3 origin-left border-y border-ink/20 bg-linear-to-r from-[#f3cf8c] via-[#fff6df] to-[#f7dfae] opacity-0" />
      <div data-glow className="absolute inset-x-0 top-1.5 h-24 origin-top bg-linear-to-b from-[#f3cf8c]/60 to-transparent opacity-0" />
    </div>
  );
}
