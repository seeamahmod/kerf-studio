import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { ArticlePage } from "./pages/Article";
import { BudgetPage } from "./pages/Budget";
import { CareersPage } from "./pages/Careers";
import { ConsultPage } from "./pages/Consult";
import { ContactPage } from "./pages/Contact";
import { FaqPage } from "./pages/Faq";
import { GuidePage } from "./pages/Guide";
import { Home } from "./pages/Home";
import { JournalPage } from "./pages/Journal";
import { LegalPage } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";
import { ProcessPage } from "./pages/Process";
import { ProjectPage } from "./pages/Project";
import { ProjectsPage } from "./pages/Projects";
import { ServicePage } from "./pages/Service";
import { ServicesPage } from "./pages/Services";
import { StoryPage } from "./pages/Story";
import { StudioPage } from "./pages/Studio";

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="projects" element={<ProjectsPage />} />
      <Route path="projects/:slug" element={<ProjectPage />} />
      <Route path="services" element={<ServicesPage />} />
      <Route path="services/:slug" element={<ServicePage />} />
      <Route path="process" element={<ProcessPage />} />
      <Route path="budget" element={<BudgetPage />} />
      <Route path="guide" element={<GuidePage />} />
      <Route path="studio" element={<StudioPage />} />
      <Route path="careers" element={<CareersPage />} />
      <Route path="stories/nguyen-family" element={<StoryPage />} />
      <Route path="journal" element={<JournalPage />} />
      <Route path="journal/:slug" element={<ArticlePage />} />
      <Route path="consult" element={<ConsultPage />} />
      <Route path="faq" element={<FaqPage />} />
      <Route path="contact" element={<ContactPage />} />
      {legalPages.map((p) => (
        <Route key={p.path} path={p.path} element={<LegalPage page={p} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
