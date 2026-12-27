import { Link, useParams } from "react-router-dom";
import { BeforeAfter } from "../components/BeforeAfter";
import { CallBand } from "../components/CallBand";
import { ArrowRightIcon } from "../components/icons";
import { Kerf } from "../components/Kerf";
import { Crumb } from "../components/PageHead";
import { Photo, WholePhoto } from "../components/Photo";
import { SunPlan } from "../components/SunPlan";
import { Chip, ConceptNote, Eyebrow } from "../components/ui";
import { photo } from "../data/photos";
import { projectBySlug, projectPath, projects, type Project } from "../data/projects";
import { serviceBySlug, servicePath } from "../data/services";
import { money } from "../lib/estimate";
import { NotFound } from "./NotFound";

export function ProjectPage() {
  const p = projectBySlug(useParams().slug);
  if (!p) return <NotFound />;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const service = serviceBySlug(p.service)!;

  return (
    <article key={p.slug}>
      <Opening p={p} />
      <section className="wrap grid gap-10 py-18 lg:grid-cols-2 lg:gap-24 lg:py-30">
        <div data-reveal>
          <h2 className="t-h4">The brief</h2>
          <p className="t-lead mt-4 text-stone">{p.brief}</p>
        </div>
        <div data-reveal>
          <h2 className="t-h4">Before</h2>
          <p className="t-lead mt-4 text-stone">{p.before}</p>
        </div>
      </section>
      <Kerf />
      <section className="bg-sand py-18 lg:py-30">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,424fr)_minmax(0,816fr)] lg:gap-20">
          <div className="flex flex-col gap-6 self-start lg:sticky lg:top-30">
            <Eyebrow tone="white">Plan and sun</Eyebrow>
            <h2 className="t-h3">One day of light in the {p.name}</h2>
            <p className="text-stone">{p.planNote}</p>
            <p className="text-stone">Scroll, or move the slider, to follow the sun from morning to afternoon. Times are sun time, when noon is the moment the sun stands due north.</p>
          </div>
          <SunPlan name={p.plan} title={p.name} />
        </div>
      </section>
      <section className="wrap py-18 lg:py-30">
        <h2 className="t-h2">What changed</h2>
        <ol className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3 lg:mt-14">
          {p.changes.map((c, i) => (
            <li key={c.title} className="border-t border-ink/16 pt-6">
              <p className="t-small font-medium text-umber">0{i + 1}</p>
              <h3 className="t-h5 mt-3">{c.title}</h3>
              <p className="mt-3 text-stone">{c.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid items-start gap-x-6 gap-y-10 md:grid-cols-2">
          {p.gallery.map((g, i) => (
            <figure key={g.photo} className={i ? "md:mt-24" : ""}>
              <WholePhoto name={g.photo} alt={g.alt} sizes="(width >= 1366px) 648px, (width >= 768px) 46vw, 92vw" />
              <figcaption className="mt-4 max-w-[520px] text-stone">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="wrap grid gap-12 pb-18 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-24 lg:pb-30">
        <div>
          <h2 className="t-h3">Timeline</h2>
          <ol className="mt-6 border-t border-ink/12">
            {p.timeline.map((t) => (
              <li key={t.when} className="grid gap-1 border-b border-ink/12 py-5 sm:grid-cols-[200px_1fr]">
                <p className="font-medium text-umber">{t.when}</p>
                <p>{t.what}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="self-start rounded-card bg-sand p-7 md:p-8">
          <h2 className="t-h5">What we would do differently</h2>
          <p className="mt-4 text-stone">{p.lesson}</p>
          <Link to={servicePath(service)} className="link-line mt-6 inline-block py-1 font-medium">
            More about {service.name.toLowerCase()}
          </Link>
        </div>
        <ConceptNote className="lg:col-span-2">Concept content: the {p.name}, its owners, costs and dates are invented, and the photos show other buildings. The sun in the plan is calculated for Melbourne.</ConceptNote>
      </section>
      <Link to={projectPath(next)} className="group block border-t border-ink/12 transition-colors duration-500 hover:bg-sand">
        <div className="wrap flex items-center justify-between gap-6 py-8">
          <div className="flex items-center gap-5 md:gap-8">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-field md:size-28">
              <Photo name={next.photo} alt="" sizes="112px" />
            </div>
            <div>
              <p className="t-small text-stone">Next project</p>
              <p className="t-h4 mt-1">{next.name}</p>
            </div>
          </div>
          <ArrowRightIcon size={24} className="shrink-0 transition-transform duration-500 ease-out-soft group-hover:translate-x-2" />
        </div>
      </Link>
      <CallBand title="Does your house have the same problem?" text="Send us the address and one photo of the worst room. We will tell you what we see." />
    </article>
  );
}

const Facts = ({ p }: { p: Project }) => {
  const facts = [
    ["Suburb", p.suburb],
    ["Council", p.council],
    ["Size", p.added],
    ["Energy", p.stars],
  ];
  return (
    <dl className="grid grid-cols-1 gap-x-6 border-t border-ink/12 sm:grid-cols-2">
      {facts.map(([label, value]) => (
        <div key={label} className="border-b border-ink/12 py-4">
          <dt className="t-small text-stone">{label}</dt>
          <dd className="mt-1 font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
};

/** Landscape photos run across the page, upright ones stand beside the text. Neither is cut. */
function Opening({ p }: { p: Project }) {
  const { width, height } = photo(p.photo);
  const wide = width / height > 1.2;
  const title = (
    <div className="flex flex-col items-start gap-6">
      <Crumb to="/projects">All projects</Crumb>
      <h1 className="t-hero lg:text-[72px]">{p.name}</h1>
      <p className="t-lead max-w-[520px] text-stone">{p.line}</p>
      <div className="flex flex-wrap gap-1.5">
        <Chip>
          {p.type} · {p.year}
        </Chip>
        <Chip>{money(p.build)} build</Chip>
        <Chip>{p.months} months</Chip>
      </div>
    </div>
  );

  if (!wide)
    return (
      <header className="wrap grid items-end gap-10 pt-28 lg:grid-cols-2 lg:gap-16 lg:pt-36">
        <div className="flex flex-col gap-10">
          {title}
          <Facts p={p} />
        </div>
        <WholePhoto name={p.photo} alt={p.alt} sizes="(width >= 1024px) 628px, 92vw" priority className="w-full lg:max-w-[600px] lg:justify-self-end" />
      </header>
    );

  return (
    <header className="wrap pt-28 lg:pt-36">
      <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16">
        {title}
        <Facts p={p} />
      </div>
      <div className="mt-10 lg:mt-14">
        {p.slug === "fitzroy-north-house" ? (
          <BeforeAfter
            priority
            sizes="(width >= 1366px) 1320px, 100vw"
            className="aspect-[4/3.4] sm:aspect-[16/9]"
            before={{ photo: "fitzroy-before", alt: "The rear lean-to and overgrown yard in 2023", label: "Before", detail: "the lean-to" }}
            after={{ photo: p.photo, alt: p.alt, label: "After", detail: "the new kitchen" }}
          />
        ) : (
          <WholePhoto name={p.photo} alt={p.alt} sizes="(width >= 1366px) 1320px, 92vw" priority />
        )}
      </div>
    </header>
  );
}
