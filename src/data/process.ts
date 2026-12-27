import type { PhotoName } from "./photos";

export type Step = { title: string; time: string; text: string; photo: PhotoName; alt: string; youGet: string[]; youDo: string; fee: string; honest: string };

export const steps: Step[] = [
  {
    title: "Feasibility and brief",
    time: "2 to 3 weeks",
    text: "We visit, measure and check zoning, heritage overlays and your budget, then write the brief together.",
    photo: "scale-ruler",
    alt: "Scale ruler and a brass pen on a construction drawing",
    youGet: ["A measured plan of your house", "A planning summary for your address", "A budget range, and what it does not cover"],
    youDo: "Walk us through a normal Tuesday. Tell us the number you do not want to pass.",
    fee: "Fixed price, about 5% of our total fee",
    honest: "One in five studies ends with us saying: do not build yet. That is a good result for the price.",
  },
  {
    title: "Concept design",
    time: "6 to 8 weeks",
    text: "Two or three design options with 3D views and an early cost plan from a quantity surveyor.",
    photo: "architect-drawing",
    alt: "Woman in a white shirt drawing a floor plan at a sunny desk with colour samples",
    youGet: ["Two or three real options", "Sun studies for June and December", "A first cost plan from a quantity surveyor"],
    youDo: "Live with the options for a week. Stick the plan on the fridge.",
    fee: "About 20% of our fee",
    honest: "The cost plan sometimes comes in high. We cut the drawing before we cut the quality.",
  },
  {
    title: "Permits and documentation",
    time: "12 to 20 weeks",
    text: "Town planning and building permits, plus full drawings and specs for a fixed price tender.",
    photo: "plan-compass",
    alt: "Floor plan and a drawing compass in warm window light",
    youGet: ["Planning application, if one is needed", "Full drawings, engineering and a written specification", "Prices from three builders, compared line by line"],
    youDo: "Choose taps, tiles and door handles now. Changing them later costs time on site.",
    fee: "About 45% of our fee",
    honest: "Councils set the pace here. If neighbours object, or more reports are asked for, add two to four months.",
  },
  {
    title: "Construction",
    time: "8 to 18 months",
    text: "We visit site every week, approve every claim and stay on until the final handover and defects check.",
    photo: "site-steel",
    alt: "Rolled drawings on a site bench beside a steel brace and tall windows",
    youGet: ["A weekly site visit and short written notes", "Every builder's claim checked before you pay", "A defects list, and us standing there until it is empty"],
    youDo: "Come to the frame walk. It is the last cheap moment to move a power point.",
    fee: "About 30% of our fee, monthly",
    honest: "There will be dust, a bad week and at least one phone call you do not enjoy. We make that call, not the builder.",
  },
];
