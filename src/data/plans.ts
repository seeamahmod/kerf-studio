import type { Opening } from "../lib/sun";

export type Room = { name: string; x: number; y: number; w: number; h: number; kind: "old" | "new" | "out" };

/** Floor plans in metres with north at the top. `lit` is the floor the sun can reach through each opening. */
export type Plan = { rooms: Room[]; openings: (Opening & { lit: [x: number, y: number, w: number, h: number] })[]; level: string };

const room = (kind: Room["kind"], name: string, x: number, y: number, w: number, h: number): Room => ({ kind, name, x, y, w, h });

export const plans = {
  brunswick: {
    level: "Ground floor",
    rooms: [
      room("out", "Garden", 0, -3.4, 11, 3.4),
      room("new", "Kitchen and living", 0, 0, 11, 6.4),
      room("old", "Bath", 0, 6.4, 4, 2.8),
      room("old", "Hall", 4, 6.4, 1.6, 8.4),
      room("old", "Bedroom", 5.6, 6.4, 5.4, 4),
      room("old", "Bedroom", 0, 9.2, 4, 5.6),
      room("old", "Bedroom", 5.6, 10.4, 5.4, 4.4),
    ],
    openings: [{ x1: 1.4, x2: 9.8, y: 0, lit: [0, 0, 11, 6.4] }],
  },
  flinders: {
    level: "Ground floor",
    rooms: [
      room("out", "Deck", 0, -2.8, 10.4, 2.8),
      room("new", "Living and kitchen", 0, 0, 10.4, 6),
      room("new", "Entry", 10.4, 0, 2.4, 6),
      room("new", "Main bedroom", 12.8, 0, 4.8, 4),
      room("new", "Bath", 12.8, 4, 4.8, 2),
      room("new", "Bunk room", 0, 6, 5.2, 3.6),
      room("new", "Study", 5.2, 6, 5.2, 3.6),
    ],
    openings: [
      { x1: 0.8, x2: 9.6, y: 0, lit: [0, 0, 10.4, 6] },
      { x1: 13.4, x2: 16.8, y: 0, lit: [12.8, 0, 4.8, 4] },
    ],
  },
  kew: {
    level: "First floor, rear",
    rooms: [
      room("out", "Garden below", 0, -2, 9.6, 2),
      room("new", "Bathroom", 0, 0, 4.6, 5),
      room("new", "Laundry", 4.6, 0, 2, 5),
      room("old", "Dressing", 6.6, 0, 3, 5),
      room("old", "Landing", 0, 5, 9.6, 1.6),
      room("old", "Main bedroom", 0, 6.6, 5.4, 4.6),
      room("old", "Bedroom", 5.4, 6.6, 4.2, 4.6),
    ],
    openings: [{ x1: 1.2, x2: 3.8, y: 0, lit: [0, 0, 4.6, 5] }],
  },
  fitzroy: {
    level: "Ground floor",
    rooms: [
      room("out", "Garden", 0, -4, 6.6, 4),
      room("new", "Kitchen and living", 0, 0, 6.6, 7),
      room("out", "Court", 4.2, 7, 2.4, 3),
      room("new", "Bath", 0, 7, 4.2, 3),
      room("old", "Bedroom", 0, 10, 5, 4.2),
      room("old", "Front room", 0, 14.2, 5, 4.6),
      room("old", "Hall", 5, 10, 1.6, 8.8),
    ],
    openings: [{ x1: 0.6, x2: 6, y: 0, lit: [0, 0, 6.6, 7] }],
  },
  thornbury: {
    level: "Ground floor",
    rooms: [
      room("out", "Garden", 0, -3.6, 7.6, 3.6),
      room("new", "Living and dining", 0, 0, 7.6, 6.2),
      room("new", "Kitchen", 0, 6.2, 4.8, 3.6),
      room("new", "Stair", 4.8, 6.2, 2.8, 3.6),
      room("new", "Study", 0, 9.8, 4.8, 3.2),
      room("new", "Entry", 4.8, 9.8, 2.8, 3.2),
    ],
    openings: [{ x1: 0.8, x2: 6.8, y: 0, lit: [0, 0, 7.6, 6.2] }],
  },
  northcote: {
    level: "New roof storey",
    rooms: [
      room("out", "Roof", 0, -1.6, 9.4, 1.6),
      room("new", "Main bedroom", 0, 0, 5.4, 5),
      room("new", "Bedroom", 5.4, 0, 4, 5),
      room("new", "Landing", 0, 5, 5.4, 2.4),
      room("new", "Bath", 5.4, 5, 4, 2.4),
    ],
    openings: [
      { x1: 0.9, x2: 4.6, y: 0, lit: [0, 0, 5.4, 5] },
      { x1: 6.2, x2: 8.6, y: 0, lit: [5.4, 0, 4, 5] },
    ],
  },
  carlton: {
    level: "Ground floor",
    rooms: [
      room("out", "Court", 0, -3, 5.8, 3),
      room("old", "Kitchen", 0, 0, 5.8, 4),
      room("out", "Light court", 4, 4, 1.8, 3),
      room("old", "Laundry", 0, 4, 4, 3),
      room("old", "Dining room", 0, 7, 4.3, 4.4),
      room("old", "Front room", 0, 11.4, 4.3, 4.6),
      room("old", "Hall", 4.3, 7, 1.5, 9),
    ],
    openings: [{ x1: 0.8, x2: 4.4, y: 0, lit: [0, 0, 5.8, 4] }],
  },
  brighton: {
    level: "Ground floor",
    rooms: [
      room("out", "Garden", 0, -3.2, 14, 3.2),
      room("new", "Garden pavilion", 0, 0, 14, 5.2),
      room("out", "Courtyard", 0, 5.2, 5, 3.6),
      room("new", "Link", 5, 5.2, 2.4, 3.6),
      room("old", "Bedroom", 7.4, 5.2, 6.6, 3.6),
      room("old", "Bedrooms", 0, 8.8, 5, 4.8),
      room("old", "Hall", 5, 8.8, 2.4, 4.8),
      room("old", "Sitting room", 7.4, 8.8, 6.6, 4.8),
    ],
    openings: [{ x1: 1, x2: 13, y: 0, lit: [0, 0, 14, 5.2] }],
  },
} satisfies Record<string, Plan>;

export type PlanName = keyof typeof plans;
