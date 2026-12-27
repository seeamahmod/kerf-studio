import type { LegalPage as Page } from "../data/legal";

export const LegalPage = ({ page }: { page: Page }) => (
  <article className="wrap pt-28 pb-18 lg:pt-40 lg:pb-30">
    <div className="max-w-[760px]">
      <h1 className="t-hero lg:text-[72px]">{page.title}</h1>
      <p className="t-lead mt-6">{page.intro}</p>
      {page.sections.map((s) => (
        <section key={s.title} className="mt-12 border-t border-ink/12 pt-8">
          <h2 className="t-h5">{s.title}</h2>
          <p className="mt-3 text-stone">{s.text}</p>
        </section>
      ))}
      <p className="t-small mt-12 text-stone">Last updated 26 December 2026</p>
    </div>
  </article>
);
