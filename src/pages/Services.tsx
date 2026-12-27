import { Link } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { ArrowRightIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ButtonLink, ConceptNote } from "../components/ui";
import { servicePath, services } from "../data/services";

const compare = [
  ["You love the house, not the back of it", "Rear extensions"],
  ["You love the house and it is falling apart", "Heritage renovations"],
  ["The garden is too small to touch", "Second storey additions"],
  ["Everything works except two rooms", "Kitchens and bathrooms"],
  ["You are cold, and that is the whole list", "Energy retrofits"],
  ["Nothing about the house is worth keeping", "New family homes"],
];

export const ServicesPage = () => (
  <>
    <PageHead label="Services" title="Eight ways to change a house" lead="From one bathroom to a new home. The same five people, the same weekly site visit, one fixed fee for each stage." />
    <section aria-label="All services" className="wrap pt-12 pb-18 lg:pt-16 lg:pb-30">
      <ul className="border-t border-ink/12">
        {services.map((s) => (
          <li key={s.slug} className="group relative grid grid-cols-[96px_1fr] items-center gap-x-5 gap-y-3 border-b border-ink/12 py-6 md:grid-cols-[180px_1fr_auto] md:gap-x-8 lg:grid-cols-[220px_minmax(0,1fr)_minmax(0,1fr)_200px_24px]">
            <div className="relative row-span-2 aspect-square overflow-hidden rounded-field md:row-span-1 md:aspect-[4/3]">
              <Photo name={s.photo} alt="" sizes="(width >= 1024px) 220px, 180px" className="transition-transform duration-700 ease-out-soft group-hover:scale-105" />
            </div>
            <h2 className="t-h5 lg:text-[28px]">
              <Link to={servicePath(s)} className="after:absolute after:inset-0">
                {s.name}
              </Link>
            </h2>
            <p className="hidden text-stone lg:block">{s.line}</p>
            <p className="font-medium lg:text-right">{s.price}</p>
            <ArrowRightIcon size={20} className="hidden transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5 lg:block" />
          </li>
        ))}
      </ul>
      <ConceptNote className="mt-8">Concept content: the prices are examples, not quotes. GST is included, our fee is not.</ConceptNote>
    </section>
    <section className="bg-sand py-18 lg:py-30">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,424fr)_minmax(0,816fr)] lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <h2 className="t-h3">Not sure which one you are?</h2>
          <p className="text-stone">Read the left column until something sounds like your kitchen table. If two fit, that is normal, and it is what the first call is for.</p>
          <ButtonLink to="/budget#calculator">Try the calculator</ButtonLink>
        </div>
        <dl className="flex flex-col gap-3">
          {compare.map(([when, name]) => (
            <div key={name} className="relative flex flex-col justify-between gap-1 rounded-chip bg-white px-6 py-5 sm:flex-row sm:items-center sm:gap-6">
              <dt className="text-stone">{when}</dt>
              <dd className="shrink-0 font-semibold">
                <Link to={servicePath(services.find((s) => s.name === name)!)} className="link-line py-1 after:absolute after:inset-0">
                  {name}
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
    <CallBand title="Start with a call, not a contract." text="Twenty minutes with an architect. You will know whether the idea has legs, and roughly what it costs." />
  </>
);
