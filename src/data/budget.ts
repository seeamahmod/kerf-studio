import type { HomeType } from "../lib/estimate";

export type BudgetCard = { type: HomeType; name: string; range: string; text: string; points: [string, string, string]; top?: string };

export const budgetCards: BudgetCard[] = [
  { type: "extension", name: "Rear extension", range: "A$450k to A$750k", text: "Single storey kitchen and living extension, 30 to 50 m²", points: ["New kitchen and living", "Bathroom upgrade", "Garden connection"] },
  { type: "heritage", name: "Heritage renovation", range: "A$600k to A$1.1m", text: "Front rooms restored plus extension or second storey", points: ["Heritage overlay permit", "Restored period details", "Second storey option"], top: "Most requested" },
  { type: "new", name: "New family home", range: "A$1.2m to A$2.4m", text: "Knock down and rebuild, 220 to 320 m² on an inner city block", points: ["Full planning permit", "8 star energy design", "Landscape design"] },
];

/** A typical extension at A$600k, split the way our invented projects were. Shares add up to 100. */
export const split = [
  { label: "Structure, roof and windows", share: 34 },
  { label: "Kitchen, bathroom, joinery", share: 24 },
  { label: "Services: power, water, heating", share: 16 },
  { label: "Site, demolition, scaffolding", share: 12 },
  { label: "Floors, plaster, paint", share: 9 },
  { label: "Garden and paving", share: 5 },
];

export const extras = [
  { title: "Our fee", text: "9% to 12% of the build cost, fixed for each stage once the brief is agreed. Small or very old houses sit near the top of that range." },
  { title: "Other people's fees", text: "Land surveyor, soil test, structural engineer, energy assessor, building surveyor and sometimes a heritage consultant. Allow A$15k to A$35k together." },
  { title: "Contingency", text: "Ten percent of the build for old houses, five for new ones. If it is not needed, you keep it. On old houses it is usually needed." },
  { title: "Living somewhere else", text: "Rent, storage and two moves. People forget this more often than anything else on the list." },
];
