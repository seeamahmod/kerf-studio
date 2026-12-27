import { BudgetCards } from "../components/BudgetCards";
import { SectionHead } from "../components/ui";

export const Budget = () => (
  <section data-section="06" className="section-y">
    <div className="wrap">
      <SectionHead label="Budget guide" title="What does a renovation cost in Melbourne?" className="mb-10 lg:mb-16">
        <p className="t-lead text-stone lg:w-[424px]">Typical 2026 build costs for our projects, excluding our fees, which run between 9% and 12% of build cost.</p>
      </SectionHead>
      <BudgetCards />
    </div>
  </section>
);
