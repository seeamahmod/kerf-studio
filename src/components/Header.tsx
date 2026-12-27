import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { mainNav, moreNav, phone } from "../data/nav";
import { useLenis } from "../lib/motion";
import { CloseIcon, MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { ButtonLink } from "./ui";

/** Leaves while reading down the page and comes back as soon as the visitor scrolls up. */
function useHeaderState() {
  const [state, setState] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setState({ hidden: y > last && y > 160, raised: y > 24 });
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function Header() {
  const { hidden, raised } = useHeaderState();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = useCallback(() => setOpen(false), []);
  useEffect(close, [pathname, close]);

  return (
    <>
      <header className={`site fixed inset-x-0 top-0 z-40 border-b bg-white transition-[transform,border-color] duration-500 ease-out-soft ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""} ${raised ? "border-ink/12" : "border-transparent"}`}>
        <div className={`wrap grid grid-cols-[1fr_auto] items-center transition-[padding] duration-500 ease-out-soft lg:grid-cols-[1fr_auto_1fr] ${raised ? "py-3" : "py-4 lg:pt-6 lg:pb-[23px]"}`}>
          <Logo className="justify-self-start" />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-6 desk:gap-9">
              {mainNav.map((l) => (
                <li key={l.to} className="flex">
                  <NavLink to={l.to} className="link-line py-1 leading-[1.4] font-medium">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden items-center justify-end gap-5 lg:flex">
            <Link to="/contact" className="hidden leading-[1.4] font-medium desk:block">
              {phone}
            </Link>
            <ButtonLink to="/consult">Book a consult</ButtonLink>
          </div>
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-12 place-items-center rounded-field bg-ink text-white lg:hidden">
            <MenuIcon />
          </button>
        </div>
      </header>
      {open && <MobileMenu onClose={close} />}
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis?.stop();
    const items = () => Array.from(panel.current!.querySelectorAll<HTMLElement>("a,button"));
    items()[1]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const all = items();
      const [edge, other] = e.shiftKey ? [all[0], all[all.length - 1]] : [all[all.length - 1], all[0]];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      other.focus();
    };
    // The panel only exists below the desktop layout.
    const wide = window.matchMedia("(width >= 1024px)");
    wide.addEventListener("change", onClose);
    document.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", onClose);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      lenis?.start();
      opener?.focus();
    };
  }, [lenis, onClose]);

  return (
    <div ref={panel} data-lenis-prevent role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex animate-[menu-in_.45s_var(--ease-out-soft)] flex-col overflow-y-auto bg-sand lg:hidden">
      <div className="wrap flex items-center justify-between py-4">
        <Logo className="justify-self-start" />
        <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-12 place-items-center rounded-field bg-ink text-white">
          <CloseIcon />
        </button>
      </div>
      <nav aria-label="Mobile" className="wrap flex grow flex-col justify-between gap-8 pt-4 pb-8">
        <ul>
          {mainNav.map((l) => (
            <li key={l.to} className="border-b border-ink/12">
              <NavLink to={l.to} onClick={onClose} className="block py-3 font-display text-[32px] leading-tight font-medium tracking-[-0.04em] aria-[current=page]:text-umber">
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-2 gap-x-4">
          {moreNav.map((l) => (
            <li key={l.to}>
              <Link to={l.to} onClick={onClose} className="flex min-h-11 items-center font-medium">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink to="/consult" onClick={onClose} className="w-full">
          Book a consult
        </ButtonLink>
      </nav>
    </div>
  );
}
