import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "./icons";
import { Eyebrow } from "./ui";

/** Way back to the overview page. */
export const Crumb = ({ to, children }: { to: string; children: string }) => (
  <nav aria-label="Breadcrumb">
    <Link to={to} className="group t-small inline-flex min-h-8 items-center gap-2 font-medium text-stone transition-colors duration-300 hover:text-ink">
      <ArrowLeftIcon size={16} className="transition-transform duration-300 ease-out-soft group-hover:-translate-x-1" />
      {children}
    </Link>
  </nav>
);

type Props = { label: string; title: string; lead: string; children?: ReactNode };

/** Opening of an inner page: label, one h1, a paragraph, and an optional right side. */
export const PageHead = ({ label, title, lead, children }: Props) => (
  <div className="wrap flex flex-col justify-between gap-8 pt-28 lg:flex-row lg:items-end lg:pt-40">
    <div className="flex max-w-[860px] flex-col gap-6">
      <Eyebrow>{label}</Eyebrow>
      <h1 className="t-hero lg:text-[72px]">{title}</h1>
      <p className="t-lead max-w-[640px] text-stone">{lead}</p>
    </div>
    {children}
  </div>
);
