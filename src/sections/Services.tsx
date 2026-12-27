import { useRef } from "react";
import { RailControls } from "../components/RailControls";
import { ServiceCard } from "../components/ServiceCard";
import { SectionHead } from "../components/ui";
import { services } from "../data/services";
import { useRail } from "../lib/useRail";

export function Services() {
  const rail = useRef<HTMLUListElement>(null);
  const controls = useRail(rail, services.length);
  return (
    <section data-section="03" className="relative pt-18 pb-28 md:pt-24 lg:py-30">
      <div className="wrap">
        <SectionHead label="What we design" title="Eight ways we transform Melbourne homes">
          <p className="t-lead text-stone lg:w-[424px]">Every project is led by a registered architect from first sketch to final inspection, with one fixed fee per stage.</p>
        </SectionHead>
      </div>
      <div className="@container mx-auto mt-10 max-w-[1320px] lg:mt-16">
        <ul ref={rail} aria-label="Services" tabIndex={0} className="rail desk:[--edge:0px]!">
          {services.map((s) => (
            <li key={s.slug} className="flex w-[min(84vw,360px)] md:w-[380px] desk:w-[424px]">
              <ServiceCard service={s} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap absolute inset-x-0 bottom-8 flex justify-end lg:bottom-[34px]">
        <RailControls {...controls} count={services.length} what="Service" />
      </div>
    </section>
  );
}
