import { useParams } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { Crumb } from "../components/PageHead";
import { WholePhoto } from "../components/Photo";
import { ProjectCard } from "../components/ProjectCard";
import { ServiceCard } from "../components/ServiceCard";
import { ButtonLink, Checklist, ConceptNote } from "../components/ui";
import { projectBySlug } from "../data/projects";
import { serviceBySlug, services } from "../data/services";
import { NotFound } from "./NotFound";

export function ServicePage() {
  const s = serviceBySlug(useParams().slug);
  if (!s) return <NotFound />;
  const at = services.indexOf(s);
  const others = [1, 2, 3].map((n) => services[(at + n) % services.length]);

  return (
    <article key={s.slug}>
      <header className="wrap grid items-center gap-10 pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-20 lg:pt-36">
        <div className="flex flex-col items-start gap-6">
          <Crumb to="/services">All services</Crumb>
          <h1 className="t-hero lg:text-[72px]">{s.title}</h1>
          <p className="t-lead max-w-[560px] text-stone">{s.intro}</p>
          <Checklist items={s.points} className="mt-2" />
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink to="/consult">Talk it through</ButtonLink>
            <p className="font-semibold">{s.price}</p>
          </div>
        </div>
        <WholePhoto name={s.photo} alt={s.alt} sizes="(width >= 1024px) 560px, 92vw" priority />
      </header>
      <section className="wrap py-18 lg:py-30">
        <h2 className="t-h3 max-w-[600px]">Where the work really is</h2>
        <ol className="mt-10 grid gap-6 lg:grid-cols-3">
          {s.parts.map((p, i) => (
            <li key={p.title} className="rounded-card bg-sand p-7 md:p-8">
              <p className="t-small font-medium text-umber">0{i + 1}</p>
              <h3 className="t-h5 mt-3">{p.title}</h3>
              <p className="mt-3 text-stone">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="on-dark bg-ink py-18 text-white lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-24">
          <div>
            <h2 className="t-h3">Time and permits</h2>
            <p className="mt-6 font-display text-[28px] leading-tight tracking-[-0.02em] text-ochre">{s.time}</p>
            <p className="t-lead mt-4 max-w-[680px] text-lichen">{s.permit}</p>
            <p className="t-small mt-6 max-w-[680px] text-lichen">Checked in December 2026. Rules change and differ between councils, so ask yours before you decide.</p>
          </div>
          <div>
            <h2 className="t-h5">A good fit if</h2>
            <Checklist items={s.fits} className="mt-5" />
            <p className="mt-6 border-t border-white/14 pt-6 text-lichen">{s.notFor}</p>
          </div>
        </div>
      </section>
      <section className="wrap py-18 lg:py-30">
        <h2 className="t-h3">Seen in these houses</h2>
        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {s.projects.map((slug) => (
            <li key={slug}>
              <ProjectCard project={projectBySlug(slug)!} sizes="(width >= 1366px) 648px, (width >= 768px) 46vw, 92vw" frame="aspect-[4/3.6]" />
            </li>
          ))}
        </ul>
        <ConceptNote className="mt-10">Concept content: projects, prices and times are invented examples. GST is included in build costs, our fee is not.</ConceptNote>
      </section>
      <section className="wrap pb-18 lg:pb-30">
        <h2 className="t-h3">Often planned together</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {others.map((o, i) => (
            <li key={o.slug} className={`flex ${i === 2 ? "md:hidden lg:flex" : ""}`}>
              <ServiceCard service={o} className="w-full" />
            </li>
          ))}
        </ul>
      </section>
      <CallBand title={`Thinking about ${s.name.toLowerCase()}?`} text="Ask us the question you are slightly embarrassed about. We have heard it before." />
    </article>
  );
}
