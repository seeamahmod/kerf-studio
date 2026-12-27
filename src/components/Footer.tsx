import { Link } from "react-router-dom";
import { footerNav } from "../data/nav";
import { Logo } from "./Logo";

export const Footer = () => (
  <footer data-section="11" className="site on-dark bg-ink pt-16 pb-8 text-white lg:pt-20 lg:pb-10">
    <div className="wrap">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-[424px_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4 col-span-2 sm:col-span-3 lg:col-span-1">
          <Logo className="self-start" />
          <p className="max-w-[424px] text-lichen">Residential architects for heritage renovations, extensions and new homes across Melbourne. Registered with the ARBV.</p>
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="t-small font-medium text-ochre">{group.title}</h2>
            <ul className="mt-1.5 lg:mt-3.5 lg:space-y-3.5">
              {group.links.map((l) => (
                <li key={l.label} className="flex">
                  <Link to={l.to} className="link-line flex min-h-11 items-center lg:min-h-0">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="t-small mt-16 flex flex-col justify-between gap-3 border-t border-white/14 pt-6 text-lichen md:flex-row">
        <p>© 2026 Kerf Studio Pty Ltd. We acknowledge the Wurundjeri people of the Kulin Nation.</p>
        <p>
          <Link to="/privacy" className="link-line">
            Privacy
          </Link>{" "}
          ·{" "}
          <Link to="/terms" className="link-line">
            Terms
          </Link>
        </p>
      </div>
      <p className="t-small mt-5 text-lichen">Concept website, not a real architecture practice. Designed and developed by Seeam.</p>
    </div>
  </footer>
);
