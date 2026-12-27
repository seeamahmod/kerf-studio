import { useEffect, useId, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { estimate, models, money, type Finish, type HomeType } from "../lib/estimate";
import { Choices } from "./Field";
import { ButtonLink } from "./ui";

const types = (Object.keys(models) as HomeType[]).map((value) => ({ value, label: models[value].label }));
const finishes: { value: Finish; label: string; note: string }[] = [
  { value: "simple", label: "Simple", note: "Good basics: laminate, standard windows, off the shelf tiles." },
  { value: "considered", label: "Considered", note: "Stone or timber benches, better windows, some built in joinery." },
  { value: "crafted", label: "Crafted", note: "Made for the house: custom joinery, large glass, special brick or metal." },
];
const isType = (v: string | null): v is HomeType => v !== null && v in models;

export function Calculator() {
  const id = useId();
  const [params] = useSearchParams();
  const [type, setType] = useState<HomeType>("extension");
  const [area, setArea] = useState(models.extension.start);
  const [finish, setFinish] = useState<Finish>("considered");
  const [overlay, setOverlay] = useState("no");
  const model = models[type];

  const choose = (next: HomeType) => {
    setType(next);
    setArea(models[next].start);
  };
  // The budget cards link here with their type. Read after mount, the built page knows no address query.
  const wanted = params.get("type");
  useEffect(() => {
    if (isType(wanted)) choose(wanted);
  }, [wanted]);

  const result = estimate(type, area, finish, overlay === "yes");

  return (
    <div className="grid overflow-hidden rounded-panel bg-sand lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)]">
      <form onSubmit={(e) => e.preventDefault()} aria-label="Cost estimate" className="flex flex-col gap-8 p-5 pt-8 md:p-10 lg:p-12">
        <Choices label="What are you planning?" name="type" options={types} value={type} onChange={(v) => choose(v as HomeType)} />
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={id} className="t-small font-medium">
              {model.noun}
            </label>
            <output htmlFor={id} className="t-h5 tabular-nums">
              {area} m²
            </output>
          </div>
          <input id={id} type="range" min={model.min} max={model.max} step={type === "new" ? 10 : 5} value={area} aria-valuetext={`${area} square metres`} onChange={(e) => setArea(Number(e.target.value))} className="mt-2 h-11 w-full accent-ink" />
          <p className="t-small flex justify-between text-stone">
            <span>{model.min} m²</span>
            <span>{model.max} m²</span>
          </p>
        </div>
        <div>
          <Choices label="Finish" name="finish" options={finishes} value={finish} onChange={(v) => setFinish(v as Finish)} />
          <p className="t-small text-stone">{finishes.find((f) => f.value === finish)!.note}</p>
        </div>
        <Choices
          label="Is the house in a Heritage Overlay?"
          name="overlay"
          options={[
            { value: "no", label: "No" },
            { value: "yes", label: "Yes" },
            { value: "unsure", label: "Not sure" },
          ]}
          value={overlay}
          onChange={setOverlay}
        />
      </form>
      <div className="on-dark flex flex-col gap-6 bg-ink p-5 py-8 text-white md:p-10 lg:p-12">
        <div role="status">
          <p className="t-small text-lichen">Estimated build cost, GST included</p>
          <p className="mt-3 font-display text-[clamp(2rem,1.4rem+2vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.03em]">
            {money(result.low)} to {money(result.high)}
          </p>
          <p className="mt-4 text-lichen">
            Plus our fee of 9% to 12%: {money(result.feeLow)} to {money(result.feeHigh)}
          </p>
        </div>
        <div className="border-t border-white/14 pt-6">
          <h3 className="font-semibold">What this assumes</h3>
          <ul className="t-small mt-3 flex list-disc flex-col gap-2 pl-4 text-lichen marker:text-ochre">
            <li>
              A fixed part of {money(Math.round(model.fixed))} for site, services and wet rooms, plus about A${(model.rate * model.finish[finish]).toFixed(1)}k for each m² at this finish.
            </li>
            <li>The upper number is ten percent above the lower one.</li>
            <li>
              {type === "heritage"
                ? "Heritage permits and period repairs are already counted, with or without an overlay."
                : overlay === "yes"
                  ? "Three percent added for a heritage report, matching materials and slower work."
                  : overlay === "unsure"
                    ? "No overlay counted. If there is one, allow about three percent more. VicPlan shows it for free."
                    : "Level ground and normal access. A steep block or a narrow lane costs more."}
            </li>
            <li>Not included: other consultants, contingency, furniture, rent while you are out.</li>
          </ul>
        </div>
        <p className="t-small text-ochre">A rough example, not a quote. The rates belong to an invented studio.</p>
        <ButtonLink to="/consult" tone="ochre" className="mt-auto self-start">
          Talk about this number
        </ButtonLink>
      </div>
    </div>
  );
}
