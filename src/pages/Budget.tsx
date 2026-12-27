import { BudgetCards } from "../components/BudgetCards";
import { Calculator } from "../components/Calculator";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { ConceptNote } from "../components/ui";
import { extras, split } from "../data/budget";

const widest = Math.max(...split.map((s) => s.share));

export const BudgetPage = () => (
  <>
    <PageHead label="Budget guide" title="What it costs, before you ask" lead="We print our numbers because guessing helps nobody. Build costs for 2026, GST included, our fee shown separately." />
    <section id="calculator" aria-labelledby="calculator-title" className="wrap pt-12 lg:pt-16">
      <h2 id="calculator-title" className="t-h3 mb-8">
        Work out a rough number
      </h2>
      <Calculator />
    </section>
    <section className="wrap py-18 lg:py-30">
      <h2 className="t-h2 mb-10 max-w-[700px] lg:mb-14">Three typical projects</h2>
      <BudgetCards />
    </section>
    <section className="bg-sand py-18 lg:py-30">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,424fr)_minmax(0,816fr)] lg:gap-20">
        <div className="flex flex-col gap-5">
          <h2 className="t-h3">Where the money goes in a rear extension</h2>
          <p className="text-stone">Forty square metres with a kitchen and one bathroom, at about A$600k. The part you see every day is less than half.</p>
        </div>
        <dl className="flex flex-col gap-5">
          {split.map((s) => (
            <div key={s.label}>
              <div className="flex justify-between gap-4 font-medium">
                <dt>{s.label}</dt>
                <dd className="tabular-nums">{s.share}%</dd>
              </div>
              <div aria-hidden="true" className="mt-2 h-3 rounded-full bg-white">
                <div className="h-full rounded-full bg-ochre" style={{ width: `${(s.share / widest) * 100}%` }} />
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
    <section className="wrap py-18 lg:py-30">
      <h2 className="t-h2 max-w-[700px]">The bills that are not the build</h2>
      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {extras.map((e) => (
          <li key={e.title} className="border-t border-ink/16 pt-6">
            <h3 className="t-h5">{e.title}</h3>
            <p className="mt-3 text-stone">{e.text}</p>
          </li>
        ))}
      </ul>
      <ConceptNote className="mt-14">Concept content: all costs are invented examples to show how a studio could explain its prices. They are not advice or a quote.</ConceptNote>
    </section>
    <CallBand title="Your number is fine. Tell us what it is." text="A clear budget makes better drawings. We will say on the phone if it does not match the wish list." />
  </>
);
