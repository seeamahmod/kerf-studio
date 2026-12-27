import { CallBand } from "../components/CallBand";
import { PrintIcon } from "../components/icons";
import { WholePhoto } from "../components/Photo";
import { Button, Checklist, ConceptNote, Eyebrow } from "../components/ui";
import { chapters } from "../data/guide";

export const GuidePage = () => (
  <>
    <div className="print-plain bg-sand">
      <div className="wrap grid items-center gap-10 pt-28 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16 lg:pt-36 lg:pb-20">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow tone="white">Free guide, 2026 edition</Eyebrow>
          <h1 className="t-hero lg:text-[72px]">The Melbourne renovation guide</h1>
          <p className="t-lead max-w-[560px] text-stone">Eight short chapters, in the order in which you will need them. Read it here, or print it and write on it. There is no form to fill in and no file to download.</p>
          <Button className="no-print" arrow={false} onClick={() => window.print()}>
            <PrintIcon size={18} />
            Print or save as PDF
          </Button>
        </div>
        <WholePhoto name="plan-board" alt="Floor plan clipped to a drawing board on a timber desk" sizes="(width >= 1024px) 560px, 92vw" priority />
      </div>
    </div>
    <div className="wrap grid gap-12 py-18 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-24 lg:py-30">
      <nav aria-label="Chapters" className="no-print self-start lg:sticky lg:top-30">
        <h2 className="t-small font-medium text-stone">Chapters</h2>
        <ol className="mt-3">
          {chapters.map((c, i) => (
            <li key={c.id} className="border-b border-ink/12">
              <a href={`#${c.id}`} className="flex min-h-11 items-center gap-3 py-2 font-medium transition-colors duration-300 hover:text-umber">
                <span className="t-small w-5 text-umber tabular-nums">{i + 1}</span>
                {c.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="flex flex-col gap-16 lg:gap-20">
        {chapters.map((c, i) => (
          <article key={c.id} id={c.id} className="grid gap-8 md:grid-cols-[minmax(0,1fr)_300px] md:gap-12">
            <div>
              <p className="t-small font-medium text-umber">Chapter {i + 1}</p>
              <h2 className="t-h3 mt-3">{c.title}</h2>
              {c.text.map((t) => (
                <p key={t} className="t-lead mt-5 text-stone">
                  {t}
                </p>
              ))}
            </div>
            <div className="self-start rounded-card bg-sand p-6">
              <h3 className="font-semibold">{c.list.title}</h3>
              <Checklist items={c.list.items} className="mt-4" />
            </div>
          </article>
        ))}
        <ConceptNote>General information from a concept website, checked in December 2026. It is not planning, legal or building advice. Ask your council, a building surveyor or a registered architect about your address. Costs are invented examples.</ConceptNote>
      </div>
    </div>
    <CallBand title="Stuck at chapter one?" text="Most people are. Tell us the five annoying moments and we will help you find the project in them." />
  </>
);
