export const phone = "03 9417 2280";
export const email = "hello@kerf.studio";
export const address = "118 Gertrude Street, Fitzroy VIC 3065";

type Item = { label: string; to: string };

export const mainNav: Item[] = [
  { label: "Renovations", to: "/services/heritage-renovations" },
  { label: "Extensions", to: "/services/rear-extensions" },
  { label: "New homes", to: "/services/new-family-homes" },
  { label: "Projects", to: "/projects" },
  { label: "Studio", to: "/studio" },
];

export const moreNav: Item[] = [
  { label: "All services", to: "/services" },
  { label: "How we work", to: "/process" },
  { label: "Budget guide", to: "/budget" },
  { label: "Renovation guide", to: "/guide" },
  { label: "Journal", to: "/journal" },
  { label: "Client story", to: "/stories/nguyen-family" },
  { label: "Questions", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

/* The first links in each column are the ones in the design. */
export const footerNav: { title: string; links: Item[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Heritage renovations", to: "/services/heritage-renovations" },
      { label: "Rear extensions", to: "/services/rear-extensions" },
      { label: "New family homes", to: "/services/new-family-homes" },
      { label: "Interiors", to: "/services/interiors" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Projects", to: "/projects" },
      { label: "Process", to: "/process" },
      { label: "Team", to: "/studio#team" },
      { label: "Careers", to: "/careers" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: email, to: "/contact" },
      { label: phone, to: "/contact" },
      { label: "Instagram", to: "/contact#follow" },
      { label: "LinkedIn", to: "/contact#follow" },
    ],
  },
];
