import { Accordion } from "../components/Accordion";
import { ButtonLink, Eyebrow } from "../components/ui";
import { homeFaq } from "../data/faq";

export const Faq = () => (
  <section data-section="09" className="section-y bg-sand">
    <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,424fr)_minmax(0,816fr)] lg:gap-20">
      <div className="flex flex-col gap-6 self-start">
        <Eyebrow tone="white">FAQ</Eyebrow>
        <h2 className="t-h2">Renovation questions, answered</h2>
        <p className="t-lead text-stone">More detail in our free Melbourne renovation guide, updated every year.</p>
        <ButtonLink to="/guide" className="self-start">
          Download the guide
        </ButtonLink>
      </div>
      <Accordion items={homeFaq} />
    </div>
  </section>
);
