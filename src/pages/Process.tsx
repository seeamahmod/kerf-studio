import { CallBand } from "../components/CallBand";
import { Kerf } from "../components/Kerf";
import { PageHead } from "../components/PageHead";
import { WholePhoto } from "../components/Photo";
import { SunPlan } from "../components/SunPlan";
import { ButtonLink, Checklist, ConceptNote, Eyebrow } from "../components/ui";
import { steps } from "../data/process";

/** Typical length of each stage in months, for the bar at the top. */
const months = [0.7, 1.8, 4, 13];

export const ProcessPage = () => (
  <>
    <PageHead label="How we work" title="Four stages. You can stop after any of them." lead="Each stage has a fixed fee, a list of what you get and a point where you decide whether to go on. No stage starts without your yes." />
    <section aria-label="The four stages" className="wrap pt-12 lg:pt-16">
      <div className="flex h-20 gap-1 overflow-hidden rounded-card" role="img" aria-label="Typical length: feasibility under one month, concept two months, permits and documents four months, construction thirteen months">
        {months.map((m, i) => (
          <div key={i} style={{ flexGrow: m }} className={`flex min-w-9 basis-0 items-center justify-center font-semibold sm:justify-start sm:px-4 ${i === 0 ? "bg-ochre text-white" : i === 3 ? "bg-ink text-white" : "bg-sand"}`}>
            0{i + 1}
          </div>
        ))}
      </div>
      <p className="t-small mt-3 text-stone">Drawn to scale for a typical extension, about 20 months. Waiting for councils and builders comes on top.</p>
      <ol className="mt-16 flex flex-col gap-18 lg:mt-24 lg:gap-30">
        {steps.map((s, i) => (
          <li key={s.title} id={`stage-${i + 1}`} className="grid gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-4">
              <WholePhoto name={s.photo} alt={s.alt} sizes="(width >= 1024px) 424px, 92vw" className="md:sticky md:top-30" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2 font-medium">
                <span className={`grid size-12 place-items-center rounded-full ${i ? "bg-sand" : "bg-ochre text-white"}`}>0{i + 1}</span>
                <span className="text-umber">{s.time}</span>
                <span className="text-stone">{s.fee}</span>
              </p>
              <h2 className="t-h2 mt-6">{s.title}</h2>
              <p className="t-lead mt-4 text-stone">{s.text}</p>
              <div className="mt-8 grid gap-8 border-t border-ink/12 pt-8 lg:grid-cols-2 lg:gap-6">
                <div>
                  <h3 className="font-semibold">You get</h3>
                  <Checklist items={s.youGet} className="mt-4" />
                </div>
                <div>
                  <h3 className="font-semibold">You do</h3>
                  <p className="mt-4 text-stone">{s.youDo}</p>
                </div>
              </div>
              <p className="mt-8 rounded-chip bg-sand p-6">
                <strong className="font-semibold">Honestly: </strong>
                {s.honest}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <ConceptNote className="mt-16 mb-18 lg:mb-30">Concept content: stages, shares and times describe an invented studio.</ConceptNote>
    </section>
    <Kerf />
    <section className="bg-sand py-18 lg:py-30">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,536fr)_minmax(0,720fr)] lg:gap-16">
        <div className="flex flex-col items-start gap-6 self-start lg:sticky lg:top-30">
          <Eyebrow tone="white">Stage two, up close</Eyebrow>
          <h2 className="t-h2">We open the back wall on paper first</h2>
          <p className="t-lead text-stone">This is the plan of the Fitzroy North House. Watch the rear wall open and the sun cross the kitchen between half past eight and half past three. We do this for every option, in June and in December, before anyone talks about tiles.</p>
          <ButtonLink to="/projects/fitzroy-north-house" tone="white">
            See the finished house
          </ButtonLink>
        </div>
        <SunPlan name="fitzroy" title="Fitzroy North House" />
      </div>
    </section>
    <CallBand title="Stage zero is a phone call." text="It is free, it takes twenty minutes, and it often saves people from stage one." />
  </>
);
