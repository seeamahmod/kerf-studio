import { Link } from "react-router-dom";
import { EnquiryForm } from "../components/EnquiryForm";
import { Eyebrow } from "../components/ui";
import { address, email, phone } from "../data/nav";

/** The enquiry card. The home page and the contact page share it. */
export const EnquiryCard = ({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) => (
  <div className="grid gap-10 rounded-panel bg-sand p-3 pt-8 md:p-10 lg:grid-cols-[minmax(0,532fr)_minmax(0,596fr)] lg:gap-16 lg:p-16">
    <div className="flex flex-col gap-6 px-3 md:px-0">
      <Eyebrow tone="white">Start your project</Eyebrow>
      <Heading className="font-display text-[clamp(2rem,1.4rem+2.2vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em]">Tell us about your house. We reply within two working days.</Heading>
      <address className="flex flex-col items-start gap-3 pt-4 font-medium not-italic">
        <Link to="/contact#reach" className="link-line">
          {email}
        </Link>
        <Link to="/contact#reach" className="link-line">
          {phone}
        </Link>
        <Link to="/contact#reach" className="link-line">
          {address}
        </Link>
      </address>
    </div>
    <div className="self-start rounded-card bg-white p-4 py-6 md:p-8">
      <EnquiryForm />
    </div>
  </div>
);

export const Contact = () => (
  <section data-section="10" className="section-y">
    <div className="wrap">
      <EnquiryCard />
    </div>
  </section>
);
