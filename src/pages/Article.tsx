import { Link, useParams } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { Crumb } from "../components/PageHead";
import { Photo, WholePhoto } from "../components/Photo";
import { ConceptNote } from "../components/ui";
import { articleBySlug, articlePath, articles } from "../data/journal";
import { serviceBySlug, servicePath } from "../data/services";
import { NotFound } from "./NotFound";

export function ArticlePage() {
  const a = articleBySlug(useParams().slug);
  if (!a) return <NotFound />;
  const service = serviceBySlug(a.service)!;
  const at = articles.indexOf(a);
  const more = [1, 2].map((n) => articles[(at + n) % articles.length]);

  return (
    <article key={a.slug}>
      <header className="wrap grid items-end gap-10 pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-20 lg:pt-36">
        <div className="flex flex-col items-start gap-6">
          <Crumb to="/journal">Journal</Crumb>
          <h1 className="t-hero lg:text-[64px]">{a.title}</h1>
          <p className="t-lead text-stone">{a.lead}</p>
          <p className="t-small text-stone">
            {a.author} · <time dateTime={a.iso}>{a.date}</time> · {a.minutes} min
          </p>
        </div>
        <WholePhoto name={a.photo} alt={a.alt} sizes="(width >= 1024px) 480px, 92vw" priority />
      </header>
      <div className="wrap grid gap-12 py-18 lg:grid-cols-[minmax(0,760px)_minmax(0,320px)] lg:justify-between lg:py-30">
        <div className="flex flex-col gap-12">
          {a.body.map((b) => (
            <section key={b.title}>
              <h2 className="t-h4">{b.title}</h2>
              {b.text.map((t) => (
                <p key={t} className="t-lead mt-4 text-stone">
                  {t}
                </p>
              ))}
            </section>
          ))}
          <ConceptNote>General information, checked in December 2026, not advice for your address. The author and the studio are invented.</ConceptNote>
        </div>
        <aside className="self-start rounded-card bg-sand p-7 lg:sticky lg:top-30">
          <h2 className="font-semibold">Related service</h2>
          <p className="mt-3 text-stone">{service.line}</p>
          <Link to={servicePath(service)} className="link-line mt-5 inline-block py-1 font-medium">
            {service.name}
          </Link>
        </aside>
      </div>
      <section className="wrap pb-18 lg:pb-30">
        <h2 className="t-h3">Read next</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {more.map((m) => (
            <li key={m.slug} className="group relative grid grid-cols-[112px_1fr] items-center gap-5 border-t border-ink/12 pt-6 sm:grid-cols-[160px_1fr]">
              <div className="relative aspect-square overflow-hidden rounded-field">
                <Photo name={m.photo} alt="" sizes="160px" />
              </div>
              <div>
                <p className="t-small font-medium text-umber">{m.topic}</p>
                <h3 className="t-h6 mt-2">
                  <Link to={articlePath(m)} className="after:absolute after:inset-0">
                    {m.title}
                  </Link>
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <CallBand title="Rather ask than read?" text="Ring us with the question. If the answer is short, that was the whole consultation." />
    </article>
  );
}
