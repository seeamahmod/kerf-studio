import { useMemo, useState } from "react";
import { CallBand } from "../components/CallBand";
import { SelectField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { ProjectCard } from "../components/ProjectCard";
import { Button, ConceptNote } from "../components/ui";
import { projects, type ProjectKind } from "../data/projects";

const kinds: { value: ProjectKind | ""; label: string }[] = [
  { value: "", label: "All" },
  { value: "renovation", label: "Renovations" },
  { value: "extension", label: "Extensions" },
  { value: "new", label: "New homes" },
];
const budgets = [
  { value: "low", label: "Under A$600k", fits: (k: number) => k < 600 },
  { value: "middle", label: "A$600k to A$1m", fits: (k: number) => k >= 600 && k <= 1000 },
  { value: "high", label: "Over A$1m", fits: (k: number) => k > 1000 },
];
const suburbs = [...new Set(projects.map((p) => p.suburb))].sort().map((s) => ({ value: s, label: s }));
const none = { kind: "" as ProjectKind | "", suburb: "", budget: "" };

export function ProjectsPage() {
  const [filter, setFilter] = useState(none);
  const found = useMemo(() => {
    const budget = budgets.find((b) => b.value === filter.budget);
    return projects.filter((p) => (!filter.kind || p.kind === filter.kind) && (!filter.suburb || p.suburb === filter.suburb) && (!budget || budget.fits(p.build)));
  }, [filter]);

  return (
    <>
      <PageHead label="Projects" title="Eight houses, with the prices on them" lead="Every project page shows the plan, the build cost, how long it took and one thing we would do differently." />
      <section aria-label="All projects" className="wrap pt-12 pb-18 lg:pt-16 lg:pb-30">
        <div className="grid items-end gap-4 border-y border-ink/12 py-5 sm:grid-cols-2 lg:grid-cols-[1fr_220px_220px]">
          <div role="group" aria-label="Type of project" className="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-1">
            {kinds.map((k) => (
              <button key={k.value} type="button" aria-pressed={filter.kind === k.value} onClick={() => setFilter({ ...filter, kind: k.value })} className={`h-12 rounded-field px-4 font-medium transition-colors duration-300 sm:px-5 ${filter.kind === k.value ? "bg-ink text-white" : "bg-sand hover:bg-sand/60"}`}>
                {k.label}
              </button>
            ))}
          </div>
          <SelectField label="Suburb" placeholder="Any suburb" options={suburbs} value={filter.suburb} onChange={(suburb) => setFilter({ ...filter, suburb })} />
          <SelectField label="Build cost" placeholder="Any budget" options={budgets} value={filter.budget} onChange={(budget) => setFilter({ ...filter, budget })} />
        </div>
        <p role="status" className="t-small mt-5 text-stone">
          {found.length === 1 ? "1 project" : `${found.length} projects`}
        </p>
        {found.length ? (
          <ul className="mt-6 grid gap-x-6 gap-y-14 md:grid-cols-2">
            {found.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} heading="h2" sizes="(width >= 1366px) 648px, (width >= 768px) 46vw, 92vw" frame="aspect-[4/3.6]" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 flex flex-col items-start gap-5 rounded-card bg-sand p-8 md:p-12">
            <h2 className="t-h4">No house fits all three.</h2>
            <p className="max-w-[520px] text-stone">We have not built that combination yet. Try a wider budget or another suburb.</p>
            <Button tone="dark" arrow={false} onClick={() => setFilter(none)}>
              Show all projects
            </Button>
          </div>
        )}
        <ConceptNote className="mt-16 max-w-[700px]">Concept content: these houses, clients, prices and dates are invented, and the photos show other buildings.</ConceptNote>
      </section>
      <CallBand title="Yours could be the difficult one. We like those." text="Tell us the suburb and what annoys you about the house. Twenty minutes, no cost, no slides." />
    </>
  );
}
