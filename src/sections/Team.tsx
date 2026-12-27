import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { ButtonLink, SectionHead } from "../components/ui";
import { team } from "../data/team";

export const Team = () => (
  <section data-section="08" className="section-y">
    <div className="wrap">
      <SectionHead label="The studio" title="A small team of registered Melbourne architects">
        <ButtonLink to="/careers" tone="sand" className="self-start lg:self-auto">
          Join the studio
        </ButtonLink>
      </SectionHead>
      <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,872fr)_minmax(0,424fr)] lg:gap-6">
        <div data-scale className="relative aspect-[3/2] overflow-hidden rounded-card lg:aspect-auto lg:h-[520px]">
          <Photo name="team" alt="Five people of the Kerf team standing together in a brick studio with a view of the city" sizes="(width >= 1024px) 872px, 100vw" />
        </div>
        <ul className="self-start border-t border-ink/12">
          {team.map((p) => (
            <li key={p.name} className="border-b border-ink/12">
              <Link to="/studio#team" className="group flex items-center justify-between gap-4 py-[22px]">
                <span className="t-h6 shrink-0 transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5">{p.name}</span>
                <span className="t-small text-right text-stone">{p.role}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
