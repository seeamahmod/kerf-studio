import type { ReactNode } from "react";
import { InstagramIcon, LinkedinIcon } from "../components/icons";
import { ButtonLink, ConceptNote } from "../components/ui";
import { address, email, phone } from "../data/nav";
import { EnquiryCard } from "../sections/Contact";

const Block = ({ id, title, children }: { id?: string; title: string; children: ReactNode }) => (
  <div id={id} className="border-t border-ink/16 pt-6">
    <h2 className="t-h5">{title}</h2>
    <div className="mt-4 flex flex-col items-start gap-2 text-stone">{children}</div>
  </div>
);

export const ContactPage = () => (
  <>
    <div className="wrap pt-28 lg:pt-32">
      <EnquiryCard heading="h1" />
    </div>
    <section aria-label="Ways to reach us" className="wrap grid gap-x-6 gap-y-12 py-18 md:grid-cols-3 lg:py-30">
      <Block id="reach" title="Reach us">
        <p className="font-medium text-ink">{email}</p>
        <p className="font-medium text-ink">{phone}</p>
        <p>These belong to the concept and are not connected. Please do not write or ring.</p>
      </Block>
      <Block title="Visit">
        <p className="font-medium text-ink">{address}</p>
        <p>Weekdays from 8:30 to 5:30, by appointment, because somebody is always on site. The tram along Gertrude Street stops nearby.</p>
      </Block>
      <Block id="follow" title="Follow">
        <p className="flex items-center gap-2.5 font-medium text-ink">
          <InstagramIcon size={18} /> Instagram
        </p>
        <p className="flex items-center gap-2.5 font-medium text-ink">
          <LinkedinIcon size={18} /> LinkedIn
        </p>
        <p>The studio is invented, so it has no accounts. The journal is where its notes are.</p>
        <ButtonLink to="/journal" tone="sand" className="mt-3">
          Read the journal
        </ButtonLink>
      </Block>
      <ConceptNote className="md:col-span-3">Kerf Studio is a concept, not a real architecture practice. Its address, phone number and email are part of the design.</ConceptNote>
    </section>
  </>
);
