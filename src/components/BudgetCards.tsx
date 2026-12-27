import { budgetCards } from "../data/budget";
import { ButtonLink, Checklist, Chip } from "./ui";

export const BudgetCards = ({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) => (
  <ul data-stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {budgetCards.map((c) => (
      <li key={c.type} className={`flex flex-col gap-6 rounded-card px-6 py-8 md:px-8 md:py-9 md:max-lg:last:col-span-2 ${c.top ? "on-dark bg-ink text-white" : "bg-sand"}`}>
        <div className="flex items-center justify-between gap-3">
          <Heading className="text-[18px] leading-[1.4] font-semibold">{c.name}</Heading>
          {c.top && <Chip tone="ochre">{c.top}</Chip>}
        </div>
        <p className="font-display text-[34px] leading-[1.1] font-medium tracking-[-0.03em] lg:text-[32px] desk:text-[40px]">{c.range}</p>
        <p className={c.top ? "text-lichen" : "text-stone"}>{c.text}</p>
        <Checklist items={c.points} className={`border-t pt-6 ${c.top ? "border-white/14" : "border-ink/14"}`} />
        <ButtonLink to={`/budget?type=${c.type}#calculator`} tone={c.top ? "ochre" : "white"} className="self-start">
          Get a cost estimate
        </ButtonLink>
      </li>
    ))}
  </ul>
);
