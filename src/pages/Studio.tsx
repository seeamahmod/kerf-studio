import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { Photo, WholePhoto } from "../components/Photo";
import { ButtonLink, ConceptNote } from "../components/ui";
import { team } from "../data/team";

const ideas = [
  { title: "Kerf", text: "The kerf is the width a saw takes away. A good joiner plans for it, or the last piece does not fit. We like a name that admits every change costs a little material." },
  { title: "Repair first", text: "The greenest wall is the one already standing. We ask what can stay before we ask what could be new." },
  { title: "Few jobs at a time", text: "Eight houses on site is our limit, because there are five of us and one week has five days." },
  { title: "Plain words", text: "If a drawing needs a speech, we draw it again. You should be able to explain your own house to your neighbour." },
];

export const StudioPage = () => (
  <>
    <PageHead label="The studio" title="Five people, one table, a lot of offcuts" lead="Kerf Studio works from Gertrude Street in Fitzroy. We design houses for people who intend to stay in them." />
    <div className="wrap pt-12 lg:pt-16">
      <WholePhoto name="team" alt="The five members of the studio in their brick office with models and drawings behind them" sizes="(width >= 1366px) 1320px, 92vw" priority />
    </div>
    <section className="wrap py-18 lg:py-30">
      <h2 className="t-h2 mb-10 lg:mb-14">What we believe</h2>
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:gap-x-24">
        {ideas.map((i) => (
          <li key={i.title} className="border-t border-ink/16 pt-6">
            <h3 className="t-h4">{i.title}</h3>
            <p className="t-lead mt-3 text-stone">{i.text}</p>
          </li>
        ))}
      </ul>
    </section>
    <section id="team" className="bg-sand py-18 lg:py-30">
      <div className="wrap">
        <h2 className="t-h2">Who you will meet</h2>
        <ul className="mt-10 flex flex-col gap-3 lg:mt-14">
          {team.map((p) => (
            <li key={p.name} className="grid grid-cols-[72px_1fr] items-center gap-x-5 gap-y-4 rounded-card bg-white p-5 md:grid-cols-[104px_1fr] lg:grid-cols-[104px_260px_1fr] md:gap-x-8 md:p-6">
              <div className="relative size-18 overflow-hidden rounded-full md:max-lg:row-span-2 md:max-lg:self-start md:size-26">
                <Photo name={p.photo} alt={`Portrait of ${p.name}`} sizes="104px" />
              </div>
              <div>
                <h3 className="t-h5">{p.name}</h3>
                <p className="t-small mt-1 text-stone">{p.role}</p>
              </div>
              <div className="col-span-2 md:col-span-1 md:max-lg:col-start-2">
                <p className="text-stone">{p.about}</p>
                <p className="mt-2 font-medium">{p.ask}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <ConceptNote className="max-w-[640px]">Concept content: these five people do not exist, and Kerf Studio is not a registered architecture practice.</ConceptNote>
          <ButtonLink to="/careers">Join the studio</ButtonLink>
        </div>
      </div>
    </section>
    <CallBand title="Come and see the models." text="Balsa, cardboard and one made of toast by somebody's son. Book a time and we put the kettle on." />
  </>
);
