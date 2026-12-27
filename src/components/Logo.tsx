import { Link } from "react-router-dom";

export const Logo = ({ className = "" }: { className?: string }) => (
  <Link to="/" aria-label="Kerf Studio, home" className={`relative inline-flex items-center gap-1 font-display text-[30px] leading-[33px] font-medium tracking-[-0.04em] ${className}`}>
    kerf
    <span className="mt-6 size-2 rounded-full bg-ochre" />
  </Link>
);
