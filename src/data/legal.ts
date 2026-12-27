export type LegalPage = { path: string; title: string; intro: string; sections: { title: string; text: string }[] };

export const legalPages: LegalPage[] = [
  {
    path: "/privacy",
    title: "Privacy",
    intro: "Short version: this is a concept website, it collects nothing, and the forms go nowhere.",
    sections: [
      { title: "What you type into forms", text: "The forms on this site check your answers in your own browser and show a result on the page. Nothing is sent, saved or emailed. When you close or reload the page, it is gone." },
      { title: "Cookies and tracking", text: "There are no cookies, no analytics, no advertising pixels and no embedded maps or videos. Fonts and pictures come from the same server as the page." },
      { title: "Server logs", text: "The company that hosts the site may keep short technical logs, such as an IP address and the time of a visit, to keep the service running and safe. We do not combine these with anything." },
      { title: "If this were a real studio", text: "A real practice would name the person responsible for your data here, say how long enquiries are kept and explain how to see or delete them. Kerf Studio does not exist, so there is no data to ask for." },
    ],
  },
  {
    path: "/terms",
    title: "Terms",
    intro: "Kerf Studio is an invented practice. Please read this page before you rely on anything else here.",
    sections: [
      { title: "Not an architecture practice", text: "In Victoria only people registered with the Architects Registration Board of Victoria may call themselves architects. Kerf Studio is a design concept. It is not registered, offers no services and cannot take on work. To find a real architect, search the public register of the board." },
      { title: "Invented content", text: "The people, clients, projects, awards, ratings, prices and dates on this site are made up. The photographs show other places." },
      { title: "Costs and calculator", text: "The budget ranges and the calculator are rough examples to show how such a tool could work. They are not a quote, a valuation or advice. Real costs depend on the site, the season and the builder." },
      { title: "Planning and building rules", text: "The articles and the guide describe rules in general words and were checked in December 2026. Rules change often and differ between councils. Ask your council, a registered building surveyor or a registered architect before you decide anything." },
      { title: "Copyright", text: "The design and the code are by Seeam. The code is published under the MIT License. Photographs belong to their makers and are used under the licence of their source." },
    ],
  },
];
