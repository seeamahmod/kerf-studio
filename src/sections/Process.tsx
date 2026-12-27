import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";
import { steps } from "../data/process";

export const Process = () => (
  <section data-section="05" className="section-y bg-sand">
    <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,536fr)_minmax(0,720fr)] lg:gap-16">
      <div className="flex flex-col gap-7 self-start lg:sticky lg:top-30">
        <Eyebrow tone="white">How we work</Eyebrow>
        <h2 className="t-h2">From first sketch to moving in, in four clear stages</h2>
        <div data-parallax="0.3" className="relative aspect-[536/420] overflow-hidden rounded-card">
          <Photo name="sketching" alt="Architect sketching a house over a floor plan, with a coffee on the desk" sizes="(width >= 1024px) 536px, 100vw" className="object-[50%_60%]" />
        </div>
      </div>
      <ol data-stagger className="flex flex-col gap-4 lg:justify-between">
        {steps.map((s, i) => (
          <li key={s.title} className="group relative flex grow items-start gap-4 rounded-card bg-white p-5 sm:items-center sm:gap-6 md:p-7">
            <span className={`grid size-12 shrink-0 place-items-center rounded-full leading-[1.2] font-semibold transition-colors duration-500 ${i === 0 ? "bg-ochre text-white" : "bg-sand group-hover:bg-ochre group-hover:text-white"}`}>0{i + 1}</span>
            <div className="grow">
              <div className="flex flex-col justify-between gap-x-4 gap-y-1 sm:flex-row sm:items-center">
                <h3 className="t-h5">
                  <Link to={`/process#stage-${i + 1}`} className="after:absolute after:inset-0 after:rounded-card">
                    {s.title}
                  </Link>
                </h3>
                <p className="t-small shrink-0 font-medium text-ochre">{s.time}</p>
              </div>
              <p className="mt-2 text-stone">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
