import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { ArrowRightIcon, CheckIcon } from "./icons";

const tones = {
  dark: "bg-ink text-white hover:bg-moss",
  sand: "bg-sand text-ink hover:bg-[color-mix(in_oklab,var(--color-sand),var(--color-ink)_8%)]",
  white: "bg-white text-ink hover:bg-white/70",
  ochre: "bg-ochre text-white hover:bg-[color-mix(in_oklab,var(--color-ochre),var(--color-ink)_14%)]",
};
type Tone = keyof typeof tones;

const button = (tone: Tone, className: string) =>
  `group/btn inline-flex h-13 items-center justify-center gap-2.5 rounded-field px-6 text-base leading-[1.2] font-semibold whitespace-nowrap transition-colors duration-300 ${tones[tone]} ${className}`;

const Arrow = () => <ArrowRightIcon size={16} className="shrink-0 transition-transform duration-300 ease-out-soft group-hover/btn:translate-x-1" />;

export const ButtonLink = ({ tone = "dark", className = "", children, ...rest }: LinkProps & { tone?: Tone }) => (
  <Link className={button(tone, className)} {...rest}>
    {children}
    <Arrow />
  </Link>
);

export const Button = ({ tone = "dark", className = "", arrow = true, children, type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone; arrow?: boolean }) => (
  <button type={type} className={button(tone, className)} {...rest}>
    {children}
    {arrow && <Arrow />}
  </button>
);

const eyebrows = { sand: "bg-sand text-ink", white: "bg-white text-ink", moss: "bg-moss text-white" };

export const Eyebrow = ({ children, tone = "sand" }: { children: ReactNode; tone?: keyof typeof eyebrows }) => (
  <p className={`t-small inline-flex h-8 items-center gap-2 self-start rounded-chip pr-3.5 pl-3 font-medium ${eyebrows[tone]}`}>
    <span className="size-2 rounded-full bg-ochre" />
    {children}
  </p>
);

export const Chip = ({ children, tone = "sand" }: { children: ReactNode; tone?: "sand" | "white" | "ochre" }) => (
  <span className={`t-tiny inline-flex h-[29px] items-center rounded-field px-2.5 font-medium whitespace-nowrap ${tone === "ochre" ? "bg-ochre text-white" : tone === "white" ? "bg-white" : "bg-sand"}`}>{children}</span>
);

/** Ticked list under a hairline, as on the service and budget cards. */
export const Checklist = ({ items, className = "" }: { items: readonly string[]; className?: string }) => (
  <ul className={`flex flex-col gap-3 ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex gap-2.5 leading-[22px]">
        <CheckIcon size={18} className="mt-0.5 shrink-0 text-ochre" viewBox="-2 -2 22 22" />
        {item}
      </li>
    ))}
  </ul>
);

/** Section heading with the small label, and room for a paragraph or button on the right. */
export const SectionHead = ({ label, title, children, tone, className = "" }: { label: string; title: ReactNode; children?: ReactNode; tone?: keyof typeof eyebrows; className?: string }) => (
  <div className={`flex flex-col justify-between gap-6 lg:flex-row lg:items-end ${className}`}>
    <div className="flex max-w-[700px] flex-col gap-5">
      <Eyebrow tone={tone}>{label}</Eyebrow>
      <h2 className="t-h2">{title}</h2>
    </div>
    {children}
  </div>
);

export const ConceptNote = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`t-small flex gap-2.5 text-stone ${className}`}>
    <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full border border-ochre" />
    <span>{children}</span>
  </p>
);
