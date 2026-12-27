import { ButtonLink } from "./ui";

/** Closing band of an inner page. The words change with the page. */
export const CallBand = ({ title, text }: { title: string; text: string }) => (
  <section className="no-print on-dark bg-ink py-16 text-white lg:py-24">
    <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div className="flex max-w-[700px] flex-col gap-4">
        <h2 className="t-h3">{title}</h2>
        <p className="t-lead text-lichen">{text}</p>
      </div>
      <ButtonLink to="/consult" tone="ochre" className="self-start lg:self-auto">
        Free feasibility call
      </ButtonLink>
    </div>
  </section>
);
