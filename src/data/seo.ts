import { faqGroups } from "./faq";
import { articlePath, articles } from "./journal";
import { projectPath, projects } from "./projects";
import { servicePath, services } from "./services";

export const site = {
  name: "Kerf Studio",
  lang: "en-AU",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_AU",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique topic, main keyword first. The site name is added in front, 30 to 60 characters together. */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, Service). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const context = "https://schema.org";

const projectText: Record<string, string> = {
  "brunswick-east-house": "A dark 1920s bungalow in Brunswick East gets one long north facing kitchen and living room. Plan, build cost, timeline and what we would change.",
  "flinders-coastal-house": "A low black timber house among the tea trees in Flinders, with 8.2 stars. See the plan, the build cost, the timeline and the lesson from the coast.",
  "kew-edwardian": "Three cramped wet areas in a Kew Edwardian become one calm bathroom under a round skylight. With plan, build cost, timeline and photos.",
  "fitzroy-north-house": "Drag between before and after: an 1891 terrace in Fitzroy North with a new brick kitchen, 42 m² added and 7.5 stars. Plan, cost and timeline.",
  "thornbury-corner": "A compact brick and timber family home on a Thornbury corner block that was sold as too small. Plan, 8.1 star rating, build cost and timeline.",
  "northcote-roof-rooms": "Two bedrooms and a bathroom in the roof of a Northcote weatherboard, hidden from the street. Plan, build cost, timeline and one wet lesson.",
  "carlton-north-terrace": "A careful restoration of a Carlton North terrace: hall, stair, dining room and hidden warmth. From 1.9 to 5.4 stars, with plan and costs.",
  "brighton-garden-pavilion": "A long glass garden room in Brighton, joined to the old house by a short link and shaded by timber. Plan, build cost, timeline and photos.",
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  { path: "/", title: "Renovation architects, Fitzroy Melbourne", description: "Residential architects in Fitzroy for heritage renovations, rear extensions and new family homes across Melbourne. See plans, prices and timelines." },
  {
    path: "/projects",
    title: "Melbourne home projects with prices",
    description: "Eight Melbourne houses with floor plans, build costs and timelines: heritage renovations, rear extensions and new homes. Filter by suburb and budget.",
    jsonLd: [{ "@context": context, "@type": "ItemList", itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name })) }],
  },
  ...projects.map((p) => ({ path: projectPath(p), title: `${p.name}, ${p.type.toLowerCase()}`, description: projectText[p.slug] })),
  { path: "/services", title: "Residential architecture services", description: "Eight services from one bathroom to a new family home: renovations, extensions, second storeys, interiors, garden studios and energy retrofits." },
  ...services.map((s) => ({
    path: servicePath(s),
    title: s.title.length > 46 ? s.name : s.title,
    description: `${s.line} ${s.price}, with times, permits and real questions answered.`,
    jsonLd: [{ "@context": context, "@type": "Service", name: s.name, serviceType: s.name, areaServed: "Melbourne", description: s.line }],
  })),
  { path: "/process", title: "How a renovation works, stage by stage", description: "Feasibility, concept, permits, construction: what you get in each stage, what it costs, how long it takes and when you can stop. With a sun study." },
  { path: "/budget", title: "Renovation cost calculator, Melbourne", description: "Work out a rough build cost for an extension, heritage renovation or new home in Melbourne. Pick size and finish, and see every assumption we use." },
  { path: "/guide", title: "Free Melbourne renovation guide 2026", description: "Eight short chapters on renovating in Melbourne: your address, budget, sun, permits, builders and dust. Read it online or print it, with no sign up." },
  { path: "/studio", title: "The team behind the drawings", description: "Meet Grace, Sam, Priya, Daniel and Mia, the five people of Kerf Studio on Gertrude Street, Fitzroy, and read why the studio is named after a saw cut." },
  { path: "/careers", title: "Architecture jobs in Fitzroy", description: "Open desks at a small residential studio in Fitzroy: project architect, graduate, interior designer and a paid summer place. See how we work." },
  { path: "/stories/nguyen-family", title: "The Nguyen family's terrace story", description: "How Linh and Tom Nguyen turned a cramped lean-to behind their 1891 Fitzroy North terrace into one kitchen with one table. In words and photos." },
  { path: "/journal", title: "Journal on light, permits and money", description: "Short, practical articles about renovating in Melbourne: north light, heritage overlays, seven star homes, builders, dust and where the money goes." },
  ...articles.map((a) => ({
    path: articlePath(a),
    title: a.title.length > 46 ? a.title.split(/,| before/)[0] : a.title,
    description: a.lead.length > 158 ? `${a.lead.slice(0, a.lead.lastIndexOf(".", 157))}.` : a.lead,
    jsonLd: [{ "@context": context, "@type": "Article", headline: a.title, datePublished: a.iso, inLanguage: "en-AU", author: { "@type": "Organization", name: "Kerf Studio" }, description: a.lead }],
  })),
  { path: "/consult", title: "Book a free feasibility call", description: "Tell us about the house, the idea and a time that suits. Twenty minutes with an architect about what is possible, what it costs and what comes next." },
  {
    path: "/faq",
    title: "Renovation questions answered",
    description: "How long does it take, do I need a planning permit, what are the fees, can we stay in the house? Straight answers about renovating in Melbourne.",
    jsonLd: [{ "@context": context, "@type": "FAQPage", mainEntity: faqGroups.flatMap((g) => g.items).map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) }],
  },
  { path: "/contact", title: "Contact the Fitzroy studio", description: "Tell us about your house: suburb, budget and what you would like to change. We reply within two working days, from Gertrude Street in Fitzroy." },
  { path: "/privacy", title: "Privacy, what we do not collect", description: "This concept website uses no cookies and no trackers, and its forms send nothing. Read what happens to the things you type and what a host may log." },
  { path: "/terms", title: "Terms and concept notice", description: "Kerf Studio is an invented practice, not a registered architecture firm. What that means for the projects, prices, calculator and articles here." },
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
