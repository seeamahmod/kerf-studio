import { useId, useState } from "react";
import { MinusIcon, PlusIcon } from "./icons";

export type Question = { q: string; a: string };

/** Questions that open one at a time; the first is open. */
export function Accordion({ items, tone = "white" }: { items: readonly Question[]; tone?: "white" | "sand" }) {
  const id = useId();
  const [open, setOpen] = useState(0);
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <li key={item.q} className={`rounded-chip ${tone === "white" ? "bg-white" : "bg-sand"}`}>
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={on}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 rounded-chip px-5 py-6 text-left font-display text-[20px] leading-[1.3] font-medium tracking-[-0.02em] md:pr-6 md:pl-7 md:text-[22px]"
              >
                {item.q}
                <span className={`grid size-10 shrink-0 place-items-center rounded-field transition-colors duration-300 ${on ? "bg-ink text-white" : tone === "white" ? "bg-sand" : "bg-white"}`}>
                  {on ? <MinusIcon size={16} /> : <PlusIcon size={16} />}
                </span>
              </button>
            </h3>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} inert={!on} className={`grid transition-[grid-template-rows,margin,visibility] duration-500 ease-out-soft ${on ? "-mt-3 grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-stone md:pr-6 md:pl-7">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
