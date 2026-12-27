import { Accordion } from "../components/Accordion";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { ConceptNote } from "../components/ui";
import { faqGroups } from "../data/faq";

export const FaqPage = () => (
  <>
    <PageHead label="Questions" title="Asked at every first meeting" lead="Time, money, dust and neighbours. If yours is missing, it is probably the interesting one, so ring us." />
    <div className="wrap flex flex-col gap-16 py-14 lg:gap-24 lg:py-24">
      {faqGroups.map((g) => (
        <section key={g.title} className="grid gap-6 lg:grid-cols-[minmax(0,320fr)_minmax(0,920fr)] lg:gap-20">
          <h2 className="t-h3">{g.title}</h2>
          <Accordion items={g.items} tone="sand" />
        </section>
      ))}
      <ConceptNote>General information, checked in December 2026, not advice for your address. Prices and habits belong to an invented studio.</ConceptNote>
    </div>
    <CallBand title="The interesting question goes here." text="Twenty minutes, free, and we do not mind a list." />
  </>
);
