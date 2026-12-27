import { Kerf } from "../components/Kerf";
import { Budget } from "../sections/Budget";
import { Contact } from "../sections/Contact";
import { Faq } from "../sections/Faq";
import { Hero } from "../sections/Hero";
import { Numbers } from "../sections/Numbers";
import { Process } from "../sections/Process";
import { Projects } from "../sections/Projects";
import { Services } from "../sections/Services";
import { Story } from "../sections/Story";
import { Team } from "../sections/Team";

export const Home = () => (
  <>
    <Hero />
    <Numbers />
    <Kerf />
    <Services />
    <Projects />
    <Kerf />
    <Process />
    <Budget />
    <Kerf />
    <Story />
    <Team />
    <Faq />
    <Contact />
  </>
);
