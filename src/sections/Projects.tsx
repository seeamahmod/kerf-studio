import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../components/icons";
import { ProjectCard } from "../components/ProjectCard";
import { RailControls } from "../components/RailControls";
import { SectionHead } from "../components/ui";
import { projects } from "../data/projects";
import { useRail } from "../lib/useRail";

const width = { wide: "w-[min(84vw,520px)] lg:w-[720px]", middle: "w-[min(84vw,440px)] lg:w-[560px]", narrow: "w-[min(84vw,360px)] lg:w-[424px]" };
const sizes = { wide: "(width >= 1024px) 720px, 84vw", middle: "(width >= 1024px) 560px, 84vw", narrow: "(width >= 1024px) 424px, 84vw" };

export function Projects() {
  const rail = useRef<HTMLUListElement>(null);
  const controls = useRail(rail, projects.length);
  return (
    <section data-section="04" className="@container pt-10 pb-18 md:pt-16 md:pb-24 lg:pt-20 lg:pb-30">
      <div className="wrap">
        <SectionHead label="Recent projects" title="Melbourne homes we renovated and built">
          <RailControls {...controls} visible={1} count={projects.length} what="Project" />
        </SectionHead>
      </div>
      <ul ref={rail} aria-label="Projects" tabIndex={0} className="rail mt-10 lg:mt-16">
        {projects.map((p) => (
          <li key={p.slug} className={width[p.card]}>
            <ProjectCard project={p} sizes={sizes[p.card]} frame="h-[300px] sm:h-[380px] lg:h-[480px]" />
          </li>
        ))}
        {/* Fills the row after the last project, so that one can reach the left edge as well. */}
        <li className="w-[calc(100cqw-min(84vw,520px)-var(--edge)*2-24px)] min-w-[260px] lg:w-[calc(100cqw-720px-var(--edge)*2-24px)]">
          <Link to="/projects" className="group flex h-[300px] flex-col justify-between rounded-card bg-sand p-8 sm:h-[380px] lg:h-[480px]">
            <span className="t-h4 max-w-[12ch]">All {projects.length} projects, with plans and prices</span>
            <span className="grid size-13 place-items-center rounded-field bg-ink text-white transition-transform duration-300 ease-out-soft group-hover:translate-x-1">
              <ArrowRightIcon size={20} />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
