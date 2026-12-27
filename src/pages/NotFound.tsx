import { Photo } from "../components/Photo";
import { ButtonLink } from "../components/ui";

export const NotFound = () => (
  <section className="wrap grid items-center gap-10 pt-28 pb-18 lg:grid-cols-2 lg:gap-20 lg:pt-36 lg:pb-30">
    <div className="flex flex-col items-start gap-6">
      <p className="font-medium text-umber">404</p>
      <h1 className="t-hero lg:text-[72px]">This room was never built</h1>
      <p className="t-lead text-stone">The page has moved, or somebody cut it at concept stage. The rest of the house is still standing.</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/">Back to the front door</ButtonLink>
        <ButtonLink to="/projects" tone="sand">
          See our projects
        </ButtonLink>
      </div>
    </div>
    <div className="relative aspect-[3/2] overflow-hidden rounded-card">
      <Photo name="old-room" alt="Empty room with floorboards and sun through sash windows" sizes="(width >= 1024px) 620px, 92vw" priority />
    </div>
  </section>
);
