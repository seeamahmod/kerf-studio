import { useRef, useState, type FormEvent } from "react";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";
import { FormResult, TextField } from "./Field";
import { Button } from "./ui";

const empty = { name: "", email: "", suburb: "", budget: "", project: "" };
type Values = typeof empty;

const check = (v: Values): Errors<Values> =>
  clean({ name: checkName(v.name), email: checkEmail(v.email), suburb: need(v.suburb, "Which suburb is the house in?"), project: need(v.project, "A few words are enough.") });

export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const [done, setDone] = useState(false);
  const field = (key: keyof Values) => ({
    value: values[key],
    error: errors[key],
    onChange: (value: string) => {
      setValues((now) => ({ ...now, [key]: value }));
      setErrors((now) => ({ ...now, [key]: undefined }));
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = check(values);
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else setDone(true);
  };

  if (done)
    return (
      <FormResult title={`Thanks, ${values.name.trim().split(" ")[0]}.`} resetLabel="Write another enquiry" onReset={() => { setValues(empty); setDone(false); }}>
        <p>
          On a live site, your note about the house in {values.suburb.trim()} would now be with Grace and Sam, and you would hear back within two working days.
        </p>
      </FormResult>
    );

  return (
    <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Name" placeholder="Your full name" autoComplete="name" {...field("name")} />
        <TextField label="Email" type="email" placeholder="you@email.com" autoComplete="email" {...field("email")} />
        <TextField label="Suburb" placeholder="e.g. Northcote" autoComplete="address-level2" {...field("suburb")} />
        <TextField label="Budget" placeholder="A$450k to A$750k" {...field("budget")} />
      </div>
      <TextField label="About your project" placeholder="Renovation, extension or new home" {...field("project")} />
      <Button type="submit" className="w-full">
        Send enquiry
      </Button>
    </form>
  );
}
