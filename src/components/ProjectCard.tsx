import { Link } from "react-router-dom";
import { projectPath, type Project } from "../data/projects";
import { money } from "../lib/estimate";
import { Photo } from "./Photo";
import { Chip } from "./ui";

type Props = { project: Project; sizes: string; /** Height or ratio of the photo */ frame: string; className?: string; heading?: "h2" | "h3" };

export const ProjectCard = ({ project: p, sizes, frame, className = "", heading: Heading = "h3" }: Props) => (
  <article className={`group relative flex flex-col gap-5 ${className}`}>
    <div data-scale className={`relative overflow-hidden rounded-card bg-sand ${frame}`}>
      <Photo name={p.photo} alt={p.alt} sizes={sizes} />
    </div>
    <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-3">
      <div className="flex flex-col gap-1.5">
        <Heading className="t-h5">
          <Link to={projectPath(p)} className="after:absolute after:inset-0 after:rounded-card group-hover:text-umber">
            {p.name}
          </Link>
        </Heading>
        <p className="t-small text-stone">
          {p.type} · {p.year}
        </p>
      </div>
      <div className="flex gap-1.5">
        <Chip>{money(p.build)} build</Chip>
        <Chip>{p.months} months</Chip>
      </div>
    </div>
    <p className={`${p.card === "middle" ? "max-w-[440px]" : "max-w-[600px]"} text-stone`}>{p.line}</p>
  </article>
);
