import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ConceptNote } from "../components/ui";
import { articlePath, articles, type Article } from "../data/journal";

const topics = ["All", ...new Set(articles.map((a) => a.topic))];

export function JournalPage() {
  const [topic, setTopic] = useState("All");
  const [first, ...rest] = topic === "All" ? articles : articles.filter((a) => a.topic === topic);
  return (
    <>
      <PageHead label="Journal" title="Notes from site and studio" lead="Light, permits, dust and money. Short articles for people who are about to renovate, or are in the middle of it." />
      <section aria-label="Articles" className="wrap pt-10 pb-18 lg:pb-30">
        <div role="group" aria-label="Topic" className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`h-12 rounded-field px-5 font-medium transition-colors duration-300 ${topic === t ? "bg-ink text-white" : "bg-sand hover:bg-sand/60"}`}>
              {t}
            </button>
          ))}
        </div>
        <Feature article={first} />
        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
          {rest.map((a, i) => (
            <li key={a.slug} className={`group relative sm:max-lg:last:odd:col-span-2 sm:max-lg:last:odd:grid sm:max-lg:last:odd:grid-cols-2 sm:max-lg:last:odd:items-center sm:max-lg:last:odd:gap-6 ${i < 3 ? "lg:col-span-4" : "lg:col-span-3"}`}>
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-card">
                <Photo name={a.photo} alt={a.alt} sizes="(width >= 1024px) 424px, (width >= 640px) 46vw, 92vw" />
              </div>
              <div>
                <Meta article={a} />
                <h2 className="t-h5 mt-2">
                  <Link to={articlePath(a)} className="group-hover:text-umber after:absolute after:inset-0">
                    {a.title}
                  </Link>
                </h2>
                <p className="mt-3 text-stone">{a.lead}</p>
              </div>
            </li>
          ))}
        </ul>
        <ConceptNote className="mt-14">The authors are invented. The rules and sun angles in the articles were checked in December 2026.</ConceptNote>
      </section>
    </>
  );
}

const Meta = ({ article: a }: { article: Article }) => (
  <p className="t-small mt-5 text-stone">
    <span className="font-medium text-umber">{a.topic}</span> · {a.minutes} min · <time dateTime={a.iso}>{a.date.split(",")[0]}</time>
  </p>
);

const Feature = ({ article: a }: { article: Article }) => (
  <article className="group relative mt-10 grid items-center gap-8 rounded-panel bg-sand p-5 md:grid-cols-2 md:p-8 lg:gap-16">
    <div className="relative aspect-[4/4.2] overflow-hidden rounded-card">
      <Photo name={a.photo} alt={a.alt} sizes="(width >= 1024px) 610px, 92vw" priority />
    </div>
    <div className="pb-4">
      <Meta article={a} />
      <h2 className="t-h2 mt-3">
        <Link to={articlePath(a)} className="after:absolute after:inset-0">
          {a.title}
        </Link>
      </h2>
      <p className="t-lead mt-5 text-stone">{a.lead}</p>
    </div>
  </article>
);
