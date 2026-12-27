import { Link } from "react-router-dom";
import { servicePath, services, type Service } from "../data/services";
import { Checklist } from "./ui";

export function ServiceCard({ service: s, className = "" }: { service: Service; className?: string }) {
  const Icon = s.icon;
  return (
    <article className={`group relative flex flex-col rounded-card bg-sand p-6 transition-colors duration-500 md:p-8 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="grid size-14 place-items-center rounded-full bg-white transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
          <Icon size={20} />
        </span>
        <span className="t-small font-medium text-stone">{String(services.indexOf(s) + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="t-h4 mt-8">
        <Link to={servicePath(s)} className="after:absolute after:inset-0 after:rounded-card">
          {s.name}
        </Link>
      </h3>
      <p className="mt-3 text-stone">{s.line}</p>
      <Checklist items={s.points} className="mt-8 border-t border-ink/12 pt-6" />
      <p className="t-small mt-8 self-start rounded-field bg-white px-3.5 py-2 font-semibold">{s.price}</p>
    </article>
  );
}
