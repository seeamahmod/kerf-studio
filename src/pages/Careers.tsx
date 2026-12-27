import { useRef, useState, type FormEvent } from "react";
import { FormResult, SelectField, TextArea, TextField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { WholePhoto } from "../components/Photo";
import { Button, ConceptNote } from "../components/ui";
import { roles, terms } from "../data/careers";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

export const CareersPage = () => (
  <>
    <PageHead label="Careers" title="Join a studio that goes home at six" lead="We are small on purpose. When we hire, it is for a desk that is really empty and a house that is really waiting." />
    <section className="wrap grid gap-10 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-20 lg:pt-16">
      <div>
        <h2 className="t-h3">Open desks</h2>
        <ul className="mt-6 border-t border-ink/12">
          {roles.map((r) => (
            <li key={r.id} className="border-b border-ink/12 py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="t-h5">{r.title}</h3>
                <p className="t-small font-medium text-umber">{r.detail}</p>
              </div>
              <p className="mt-3 text-stone">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <WholePhoto name="studio-model" alt="Architect drawing at a long table full of card models" sizes="(width >= 1024px) 560px, 92vw" className="self-start" />
    </section>
    <section aria-label="Working here" className="wrap py-18 lg:py-30">
      <dl className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {terms.map((t) => (
          <div key={t.title} className="border-t border-ink/16 pt-6">
            <dt className="t-h5">{t.title}</dt>
            <dd className="mt-3 text-stone">{t.text}</dd>
          </div>
        ))}
      </dl>
    </section>
    <section id="apply" className="bg-sand py-18 lg:py-30">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,424fr)_minmax(0,816fr)] lg:gap-20">
        <div className="flex flex-col gap-5">
          <h2 className="t-h2">Say hello</h2>
          <p className="t-lead text-stone">No cover letter. Tell us about one thing you drew that was built, and what you would change now.</p>
          <ConceptNote>Concept content: Kerf Studio does not exist and is not hiring. The form only shows how applying would work.</ConceptNote>
        </div>
        <div className="rounded-card bg-white p-5 md:p-8">
          <ApplyForm />
        </div>
      </div>
    </section>
  </>
);

const empty = { name: "", email: "", role: "", folio: "", story: "" };
type Values = typeof empty;

const check = (v: Values): Errors<Values> =>
  clean({
    name: checkName(v.name),
    email: checkEmail(v.email),
    role: need(v.role, "Pick the desk you would like."),
    folio: v.folio.trim() && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v.folio.trim()) ? "That does not look like a web address." : undefined,
    story: v.story.trim().length < 20 ? "Two sentences, please." : undefined,
  });

function ApplyForm() {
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
      <FormResult title={`Nice to meet you, ${values.name.trim().split(" ")[0]}.`} resetLabel="Start again" onReset={() => { setValues(empty); setDone(false); }}>
        <p>On a live site your note for the {roles.find((r) => r.id === values.role)!.title.toLowerCase()} desk would now be with Grace, and you would get an answer either way.</p>
      </FormResult>
    );

  return (
    <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Name" placeholder="Your full name" autoComplete="name" {...field("name")} />
        <TextField label="Email" type="email" placeholder="you@email.com" autoComplete="email" {...field("email")} />
        <SelectField label="Role" placeholder="Choose a role" options={roles.map((r) => ({ value: r.id, label: r.title }))} {...field("role")} />
        <TextField label="Folio link, if you have one" inputMode="url" placeholder="yourname.com" {...field("folio")} />
      </div>
      <TextArea label="One thing you drew that was built" placeholder="A stair, a shelf, a house" {...field("story")} />
      <Button type="submit" className="w-full">
        Send
      </Button>
    </form>
  );
}
