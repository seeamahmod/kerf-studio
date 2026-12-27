/* The budget calculator. A fixed part (demolition, site, services, wet areas) plus a rate for each square metre.
 * The numbers are set so that typical sizes land on the ranges printed on the budget cards. */

export type HomeType = "extension" | "heritage" | "new";
export type Finish = "simple" | "considered" | "crafted";

export type Model = { label: string; noun: string; min: number; max: number; start: number; fixed: number; rate: number; finish: Record<Finish, number>; overlay: number };

export const models: Record<HomeType, Model> = {
  extension: { label: "Rear extension", noun: "New floor area", min: 30, max: 90, start: 40, fixed: 197, rate: 8.44, finish: { simple: 1, considered: 1.07, crafted: 1.15 }, overlay: 0.03 },
  heritage: { label: "Heritage renovation", noun: "Area renovated or added", min: 15, max: 160, start: 70, fixed: 292, rate: 6.15, finish: { simple: 1, considered: 1.07, crafted: 1.15 }, overlay: 0 },
  new: { label: "New family home", noun: "Floor area", min: 220, max: 420, start: 260, fixed: 338, rate: 4.61, finish: { simple: 0.85, considered: 1.05, crafted: 1.25 }, overlay: 0.03 },
};

export const FEE = { low: 0.09, high: 0.12 };
/** The top of the range sits ten percent above the bottom. */
const SPREAD = 1.1;

const round = (thousands: number) => Math.round(thousands / 10) * 10;

export function estimate(type: HomeType, area: number, finish: Finish, overlay: boolean) {
  const m = models[type];
  const build = (m.fixed + m.rate * area * m.finish[finish]) * (overlay ? 1 + m.overlay : 1);
  const low = round(build);
  const high = round(build * SPREAD);
  return { low, high, feeLow: Math.round(low * FEE.low), feeHigh: Math.round(high * FEE.high) };
}

/** 450 -> A$450k, 1200 -> A$1.2m */
export const money = (thousands: number) =>
  thousands >= 1000 ? `A$${(thousands / 1000).toFixed(2).replace(/\.?0+$/, "")}m` : `A$${thousands}k`;
