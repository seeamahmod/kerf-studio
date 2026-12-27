import { useEffect, useRef, useState, type FormEvent } from "react";
import { Choices, FormResult, SelectField, TextField, type Option } from "../components/Field";
import { Button, Checklist, ConceptNote, Eyebrow } from "../components/ui";
import { nextDays, times, type Day } from "../lib/slots";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const options = (list: string[]): Option[] => list.map((v) => ({ value: v, label: v }));
const plans = options(["Renovation", "Extension", "New home", "One or two rooms", "Not sure yet"]);
const ages = options(["Before 1920", "1920 to 1950", "1950 to 1990", "After 1990", "Empty block"]);
const overlays = options(["Yes", "No", "Not sure"]);
const budgets = options(["Under A$450k", "A$450k to A$750k", "A$750k to A$1.2m", "Over A$1.2m", "No idea yet"]);
const starts = options(["As soon as possible", "Within a year", "Later, we are planning"]);

const empty = { suburb: "", age: "", overlay: "", plan: "", budget: "", start: "", day: "", time: "", name: "", email: "" };
type Values = typeof empty;
const stages: { title: string; keys: (keyof Values)[] }[] = [
  { title: "The house", keys: ["suburb", "age", "overlay"] },
  { title: "The idea", keys: ["plan", "budget", "start"] },
  { title: "The call", keys: ["day", "time", "name", "email"] },
];

const check = (v: Values, keys: (keyof Values)[]): Errors<Values> => {
  const all: Errors<Values> = {
    suburb: need(v.suburb, "Which suburb is it in?"),
    age: need(v.age, "A guess is fine."),
    overlay: need(v.overlay, "Choose one. Not sure is an answer."),
    plan: need(v.plan, "Pick the closest one."),
    budget: need(v.budget, "Pick a range, or no idea yet."),
    start: need(v.start, "Roughly when?"),
    day: need(v.day, "Pick a day."),
    time: need(v.time, "Pick a time."),
    name: checkName(v.name),
    email: checkEmail(v.email),
  };
  return clean(Object.fromEntries(keys.map((k) => [k, all[k]])));
};

export function ConsultPage() {
  const form = useRef<HTMLFormElement>(null);
  const [days, setDays] = useState<Day[]>([]);
  const [stage, setStage] = useState(0);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const [done, setDone] = useState(false);
  useEffect(() => setDays(nextDays()), []);

  const field = (key: keyof Values) => ({
    value: values[key],
    error: errors[key],
    onChange: (value: string) => {
      setValues((now) => ({ ...now, [key]: value }));
      setErrors((now) => ({ ...now, [key]: undefined }));
    },
  });
  const go = (to: number) => {
    setStage(to);
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("h2")?.focus());
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = check(values, stages[stage].keys);
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else if (stage < 2) go(stage + 1);
    else setDone(true);
  };
  const reset = () => {
    setValues(empty);
    setStage(0);
    setDone(false);
  };

  return (
    <section className="min-h-svh bg-sand pt-28 pb-18 lg:pt-36 lg:pb-30">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,480fr)_minmax(0,760fr)] lg:gap-20">
        <div className="flex flex-col items-start gap-6 self-start lg:sticky lg:top-30">
          <Eyebrow tone="white">Free feasibility call</Eyebrow>
          <h1 className="t-hero lg:text-[64px]">Twenty minutes about your house</h1>
          <p className="t-lead text-stone">You talk to an architect, not to a sales person. At the end you know whether the idea is possible, roughly what it costs and what to do next.</p>
          <Checklist items={["No cost and no follow up calls", "Have the address and one photo ready", "By phone, or with a coffee in Fitzroy"]} />
          <ConceptNote>Concept form: it checks your answers and shows a result, but no call is booked.</ConceptNote>
        </div>
        <div className="rounded-panel bg-white p-5 md:p-10">
          {done ? (
            <FormResult title={`${values.name.trim().split(" ")[0]}, that is all we need.`} resetLabel="Start again" onReset={reset}>
              <p>
                On a live site, your call would now be held for {days.find((d) => d.value === values.day)?.label} at {values.time}, Melbourne time.
              </p>
              <p>
                We would look up {values.suburb.trim()} before we ring{values.overlay === "Not sure" ? ", and check the overlay for you" : ""}.
              </p>
            </FormResult>
          ) : (
            <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-7">
              <div>
                <p className="t-small text-stone">Step {stage + 1} of 3</p>
                <div aria-hidden="true" className="mt-3 flex gap-1.5">
                  {stages.map((s, i) => (
                    <span key={s.title} className={`h-1.5 grow rounded-full transition-colors duration-500 ${i <= stage ? "bg-ochre" : "bg-sand"}`} />
                  ))}
                </div>
                <h2 tabIndex={-1} className="t-h4 mt-6 outline-none">
                  {stages[stage].title}
                </h2>
              </div>
              {stage === 0 && (
                <>
                  <TextField label="Suburb" placeholder="e.g. Northcote" autoComplete="address-level2" {...field("suburb")} />
                  <Choices label="When was it built?" name="age" options={ages} {...field("age")} />
                  <Choices label="Is it in a Heritage Overlay?" name="overlay" options={overlays} {...field("overlay")} />
                </>
              )}
              {stage === 1 && (
                <>
                  <Choices label="What do you have in mind?" name="plan" options={plans} {...field("plan")} />
                  <SelectField label="Build budget" placeholder="Choose a range" options={budgets} {...field("budget")} />
                  <Choices label="When would you like to start?" name="start" options={starts} {...field("start")} />
                </>
              )}
              {stage === 2 && (
                <>
                  <div>
                    <Choices label="Day" name="day" options={days} {...field("day")} />
                    <p className="t-small text-stone">Weekdays only. The studio is closed from 24 December to 10 January.</p>
                  </div>
                  <Choices label="Time, Melbourne" name="time" options={times} {...field("time")} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField label="Name" placeholder="Your full name" autoComplete="name" {...field("name")} />
                    <TextField label="Email" type="email" placeholder="you@email.com" autoComplete="email" {...field("email")} />
                  </div>
                </>
              )}
              <div className="flex flex-col-reverse justify-between gap-3 border-t border-ink/12 pt-7 sm:flex-row">
                {stage > 0 ? (
                  <Button tone="sand" arrow={false} onClick={() => go(stage - 1)}>
                    Back
                  </Button>
                ) : (
                  <span />
                )}
                <Button type="submit">{stage < 2 ? "Next" : "Ask for this time"}</Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
