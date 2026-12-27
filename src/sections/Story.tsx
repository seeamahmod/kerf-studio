import { Link } from "react-router-dom";
import { PlayIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";

const facts = [
  ["42 m²", "added"],
  ["A$12k", "under budget"],
];

export const Story = () => (
  <section data-section="07" aria-label="Client story" className="section-y on-dark bg-ink text-white">
    <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,536fr)_minmax(0,704fr)] lg:gap-20">
      <div data-parallax="0.3" className="relative aspect-[536/600] overflow-hidden rounded-card">
        <Photo name="family" alt="Linh and Tom Nguyen with their daughter on the back steps of their home" sizes="(width >= 1024px) 536px, 100vw" />
        <Link to="/stories/nguyen-family" className="group absolute bottom-5 left-5 flex items-center gap-3 rounded-chip bg-white p-2.5 pr-4.5 text-ink">
          <span className="grid size-10 place-items-center rounded-full bg-ochre text-white">
            <PlayIcon size={16} />
          </span>
          <span className="t-small font-medium">
            Watch their story · 2:14
            <span className="sr-only"> (opens the story in words and photos)</span>
          </span>
        </Link>
      </div>
      <div className="flex flex-col gap-8 lg:gap-10">
        <Eyebrow tone="moss">Client story</Eyebrow>
        <h2 className="max-w-[700px] font-display text-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] leading-[1.2] font-medium tracking-[-0.03em]">
          “Kerf kept every bit of our 1891 terrace we loved, and gave us a kitchen where the whole family actually sits together.”
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-white/16 pt-7">
          <div className="flex flex-col gap-1">
            <p className="text-[18px] leading-[1.4] font-semibold">Linh and Tom Nguyen</p>
            <p className="t-small text-lichen">Fitzroy North House · Completed March 2025</p>
          </div>
          <dl className="flex gap-10">
            {facts.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-0.5">
                <dt className="t-small text-lichen">{label}</dt>
                <dd className="font-display text-[32px] leading-[1.1] font-medium tracking-[-0.04em]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);
