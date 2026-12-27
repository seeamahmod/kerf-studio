import type { Question } from "../components/Accordion";

/** The five on the home page, first question and answer from the design. */
export const homeFaq: Question[] = [
  { q: "How long does a renovation take in Melbourne?", a: "Most of our renovations take 18 to 30 months from first meeting to moving in: about 8 months of design and permits, then 10 to 18 months of building." },
  { q: "Do I need a planning permit for a rear extension?", a: "It depends on the block. On many residential lots of 300 m² or more with no overlay, extending one house needs only a building permit. Smaller lots and houses in a Heritage Overlay usually need a planning permit as well. We check your address in the first stage." },
  { q: "Can you work with a heritage overlay?", a: "Yes, about half of our work sits in one. The overlay mostly protects what the street can see, so we restore the front, keep new work low and set back, and talk to the council's heritage advisor before we apply." },
  { q: "How much are your architect fees?", a: "Between 9% and 12% of the build cost, agreed as one fixed amount for each stage. You can stop after any stage and you keep the drawings made so far." },
  { q: "Do you recommend builders?", a: "Yes. We ask three registered builders who suit your job and have time for it, compare their prices line by line and tell you who we would choose and why. We take no commission. You sign with the builder, not with us." },
];

export const faqGroups: { title: string; items: Question[] }[] = [
  { title: "Time and permits", items: homeFaq.slice(0, 3) },
  {
    title: "Money",
    items: [
      homeFaq[3],
      { q: "What happens if the tenders come in too high?", a: "We sit down with the cheapest suitable builder and cut the job, not the standard. A simpler roof or one bathroom less saves real money. Cheaper taps do not. A first round of changes after tender is part of our fee." },
      { q: "Is GST included in your prices?", a: "Yes. Build costs and fees on this site include GST. The build costs do not include our fee, other consultants or furniture." },
      { q: "When do I pay the builder?", a: "In stages, as parts of the building are finished. We check each claim against the work on site before you pay it. Deposits and stage payments are limited by law, and a reform of those rules was due by December 2026, so read what Consumer Affairs Victoria says now before you sign." },
      { q: "What insurance should the builder have?", a: "For domestic work over A$20,000 the builder needs Home Warranty cover, the state scheme that replaced domestic building insurance on 1 July 2026. Ask for the Notice of Cover before you pay a deposit." },
    ],
  },
  {
    title: "Living through it",
    items: [
      { q: "Can we stay in the house during the work?", a: "Sometimes. Upstairs or rear work with a separate entrance can be lived with for a while. You need a tap, a toilet and a door that seals the dust out. For the weeks of demolition and wet trades we suggest going elsewhere." },
      { q: "Is there asbestos in my house?", a: "If it was built or changed before 1990, assume there is until a test says otherwise. We arrange a survey before demolition, and licensed people remove what is found. Please do not drill into old sheet walls to check." },
      { q: "What do the neighbours need to know?", a: "More than the law asks. We show them the drawings early. If the work is close to a boundary, the building surveyor may ask for protection work, and then there is a formal notice with time to respond." },
    ],
  },
  {
    title: "Working with us",
    items: [
      homeFaq[4],
      { q: "Do you take small jobs?", a: "One bathroom, yes, if it is a difficult one. One wall, probably not. The feasibility call is free, so ask, and if we are not right for it we will say who might be." },
      { q: "How far do you travel?", a: "Most projects are within forty minutes of Fitzroy. We also work on the Mornington Peninsula, two or three houses at a time, because weekly site visits need to stay weekly." },
    ],
  },
];
