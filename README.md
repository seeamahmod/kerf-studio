# Kerf Studio

Website for Kerf Studio, residential architects in Fitzroy, Melbourne, built from the Kerf Studio Figma design. It is a concept: not a real architecture practice, and the people, houses, prices and awards are invented.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · Nucleo icons

## Motion

- Kerf, the width a saw takes away: a thin cut runs along the edge between two sections, the edges part, light comes through, and it closes
- Floor plans open their rear wall, then one day of sun crosses the rooms while you scroll. The sun is calculated for Melbourne, in June or December
- The before and after photo makes one slow move to show that it can be dragged, and the word "light" catches the sun once
- Parallax, scale-on-scroll, stagger and count-up taken from the Figma layer names
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/projects` · `/projects/:slug` · `/services` · `/services/:slug` · `/process` · `/budget` · `/guide` · `/studio` · `/careers` · `/stories/nguyen-family` · `/journal` · `/journal/:slug` · `/consult` · `/faq` · `/contact` · `/privacy` · `/terms`

## Good to know

- Forms check what you type and then answer on the page. Nothing is sent or stored.
- The cost calculator is a rough model. Its rates and assumptions are in `src/lib/estimate.ts`.
- The floor plans are SVG drawings made from the numbers in `src/data/plans.ts`, the sun is in `src/lib/sun.ts`.
- Articles and the guide describe Victorian planning and building rules in general words, checked in December 2026. They are not advice.
- Photos come from the Figma design and from [Lummi](https://www.lummi.ai).

## Scripts

```bash
npm install
npm run dev
npm run build
npm run optimize:images  # 640px copies and the size list for the photos
```

## License

MIT © 2026 Seeam Ahmod
