import { Link } from "react-router-dom";
import { BeforeAfter } from "../components/BeforeAfter";
import { ArrowRightIcon, StarIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { ButtonLink, Eyebrow } from "../components/ui";

export const Hero = () => (
  <section data-section="01" className="pt-28 pb-16 lg:pt-35 lg:pb-20">
    <div className="wrap">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-4">
        <div className="flex flex-col gap-7">
          <Eyebrow>Renovation architects · Fitzroy, Melbourne</Eyebrow>
          <h1 className="t-hero lg:text-[clamp(4rem,6.2vw,5.5rem)]">
            Old Melbourne homes, <br className="hidden sm:block" />
            made <span className="sunlit">light</span> again.
          </h1>
        </div>
        <div className="flex shrink-0 flex-col gap-7 lg:w-[380px] desk:w-[424px]">
          <p className="t-lead text-stone">We design heritage renovations, rear extensions and new family homes across Melbourne’s inner north and the bayside suburbs.</p>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col desk:flex-row">
            <ButtonLink to="/projects">See our projects</ButtonLink>
            <ButtonLink to="/consult" tone="sand">
              Free feasibility call
            </ButtonLink>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative size-10 overflow-hidden rounded-full">
              <Photo name="avatar-family" alt="" sizes="40px" priority />
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="flex gap-0.5 text-ochre">
                {[1, 2, 3, 4, 5].map((n) => (
                  <StarIcon key={n} size={16} viewBox="-1.5 -1.5 21 21" />
                ))}
              </div>
              <p className="t-small text-stone">4.9 from 120 Melbourne families</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-12 lg:mt-16">
        <BeforeAfter
          priority
          sizes="(width >= 1366px) 1320px, 100vw"
          className="aspect-[4/3.4] sm:aspect-[16/9] lg:aspect-auto lg:h-[620px]"
          before={{ photo: "fitzroy-before", alt: "Rear of an 1891 weatherboard terrace with a rusty lean-to and an overgrown yard", label: "Before", detail: "1891 terrace" }}
          after={{ photo: "fitzroy-after", alt: "The same garden with a pale brick extension, timber screens and native planting", label: "After", detail: "2025 extension" }}
        >
          <ProjectChip className="absolute bottom-6 left-6 hidden sm:flex" />
        </BeforeAfter>
        <ProjectChip className="mt-3 flex border border-ink/12 sm:hidden" />
      </div>
    </div>
  </section>
);

const ProjectChip = ({ className }: { className: string }) => (
  <Link to="/projects/fitzroy-north-house" draggable={false} className={`group items-center justify-between gap-5 rounded-chip bg-white px-5 py-4 ${className}`}>
    <span className="flex flex-col gap-0.5">
      <span className="leading-[1.4] font-semibold">Fitzroy North House</span>
      <span className="t-small text-stone">42 m² added · 7.5 star energy rating</span>
    </span>
    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sand transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
      <ArrowRightIcon size={16} />
    </span>
  </Link>
);
