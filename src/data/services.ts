import type { ComponentType } from "react";
import { BathtubIcon, HouseIcon, HouseNewIcon, HouseWideIcon, SofaIcon, StairsIcon, SunIcon, TreeIcon, type IconProps } from "../components/icons";
import type { PhotoName } from "./photos";

export type Service = {
  slug: string;
  name: string;
  icon: ComponentType<IconProps>;
  line: string;
  points: [string, string, string];
  price: string;
  photo: PhotoName;
  alt: string;
  title: string;
  intro: string;
  /** Where the money, time and dust really go */
  parts: { title: string; text: string }[];
  time: string;
  permit: string;
  fits: string[];
  notFor: string;
  projects: string[];
};

export const services: Service[] = [
  {
    slug: "heritage-renovations",
    name: "Heritage renovations",
    icon: HouseIcon,
    line: "Restore the front rooms of Victorian and Edwardian homes, then open the back to light and garden.",
    points: ["Heritage overlay permits", "Period detail restoration", "Structural and energy upgrades"],
    price: "From A$380k build",
    photo: "old-room",
    alt: "Empty old room with wide floorboards and sun through tall sash windows",
    title: "Heritage renovations in Melbourne",
    intro: "Old houses are honest about what they need: dry feet, a sound roof and somebody who does not rush. We repair what can be repaired, match what cannot, and put the new work where it earns its place.",
    parts: [
      { title: "Under the floor", text: "Stumps, drains and damp come first. They are the least visible part of the budget and the one we refuse to cut." },
      { title: "The front rooms", text: "Plaster, cornices, sash windows and hearths. We list every piece, then decide together what is restored, copied or left alone." },
      { title: "The back of the house", text: "Usually the least original part and the best place for change. A north facing rear can take a lot of glass, a south facing one needs a court or a skylight." },
    ],
    time: "20 to 30 months, all stages",
    permit: "In a Heritage Overlay a planning permit is usually needed for demolition and for changes that can be seen from the street. Councils publish exemptions for smaller works, and they differ, so we check yours first.",
    fits: ["The front rooms are worth keeping", "You can live with old walls that are not straight", "Your budget has ten percent spare for surprises"],
    notFor: "If you only want the facade and nothing behind it, we are the wrong studio.",
    projects: ["brunswick-east-house", "carlton-north-terrace"],
  },
  {
    slug: "rear-extensions",
    name: "Rear extensions",
    icon: HouseWideIcon,
    line: "Add a kitchen, living room or second storey behind the house without losing the backyard.",
    points: ["Single and double storey", "Passive solar planning", "Garden and courtyard design"],
    price: "From A$450k build",
    photo: "slab-bench",
    alt: "Kitchen with a concrete island and a wide opening to a walled garden",
    title: "Rear extensions in Melbourne",
    intro: "Most extensions we are asked for are too big. A well placed 35 square metres beats a badly placed 60, costs less, and leaves room for a tomato bed.",
    parts: [
      { title: "Find the sun first", text: "We draw the winter sun before we draw a wall. If north is at the side, the new room turns to face it." },
      { title: "The joint with the old house", text: "Where new meets old is where leaks and budgets go wrong. We often leave a small court there: light for both sides, and a simpler roof." },
      { title: "Kitchen, bath, garden", text: "The three things that decide the price. Floor area matters less than most people think." },
    ],
    time: "18 to 26 months, all stages",
    permit: "On many larger blocks without overlays, extending one house needs no planning permit, only a building permit. Blocks under 300 m² and houses in a Heritage Overlay usually need both.",
    fits: ["The kitchen is where the house fails", "There is at least one wall that can face the sun", "You want to stay in the street"],
    notFor: "If the land is nearly all built on already, look at a second storey instead.",
    projects: ["fitzroy-north-house", "brighton-garden-pavilion"],
  },
  {
    slug: "new-family-homes",
    name: "New family homes",
    icon: HouseNewIcon,
    line: "Knock down and rebuild on tight inner city blocks or coastal sites, designed to 8 star energy.",
    points: ["Site and planning study", "8 star energy design", "Builder selection and tender"],
    price: "From A$1.2m build",
    photo: "garden-pavers",
    alt: "Low timber house behind a stepping stone path and a planted front garden",
    title: "New family homes in Melbourne",
    intro: "Sometimes the old house has nothing left to give. Then we start with the block: sun, slope, trees, neighbours, and the pipes nobody told you about.",
    parts: [
      { title: "Two months before the first sketch", text: "Survey, soil test, asset plans and a planning study. It is dull, and it is the cheapest insurance on the whole project." },
      { title: "Eight stars, mostly for free", text: "Orientation, insulation, good windows in the right places and careful sealing. Gadgets come last." },
      { title: "Choosing a builder", text: "We tender to three builders who have time, not to six who are curious." },
    ],
    time: "26 to 34 months, all stages",
    permit: "New homes in Victoria must reach at least 7 stars and meet a whole of home energy budget. We design for 8, so there is margin when a window changes on site.",
    fits: ["The existing house is past saving", "You plan to stay ten years or more", "You are ready to rent for a year or longer"],
    notFor: "If you want to choose from a catalogue of finished plans, a volume builder will be faster and cheaper.",
    projects: ["flinders-coastal-house", "thornbury-corner"],
  },
  {
    slug: "second-storey-additions",
    name: "Second storey additions",
    icon: StairsIcon,
    line: "Bedrooms in the roof or a full new floor, set back so the street still sees the old house.",
    points: ["Structure check first", "Overlooking and shadow study", "Stair that wastes no room"],
    price: "From A$520k build",
    photo: "northcote-bed",
    alt: "Bedroom under a sloping white timber roof with light from roof windows",
    title: "Second storey additions",
    intro: "Going up saves the garden and costs more per square metre. It is worth it when the block is small, the ground floor already works, and the walls below can carry the load.",
    parts: [
      { title: "What the walls can carry", text: "An engineer looks at stumps, walls and roof before we design anything. Two visits, one report, no guessing." },
      { title: "The neighbours", text: "Height brings overlooking and shadow. We draw the shadow for 22 September, the day councils ask about, and show it to the people next door early." },
      { title: "The stair", text: "It takes about five square metres on both floors. Put it in the wrong place and you lose a bedroom to win one." },
    ],
    time: "18 to 24 months, all stages",
    permit: "Often a planning permit, always a building permit. In heritage streets the usual question is how much of the new floor can be seen from the footpath opposite.",
    fits: ["No garden to spare", "A good ground floor", "You can move out for the weeks without a roof"],
    notFor: "If the stumps need replacing and the walls are single brick, rebuilding the rear may cost less.",
    projects: ["northcote-roof-rooms", "fitzroy-north-house"],
  },
  {
    slug: "kitchens-and-bathrooms",
    name: "Kitchens and bathrooms",
    icon: BathtubIcon,
    line: "The rooms with pipes in them, planned as part of the house and not from a showroom brochure.",
    points: ["Layout and plumbing plan", "Joinery drawn to the millimetre", "Ventilation that really works"],
    price: "From A$120k build",
    photo: "kitchen-joinery",
    alt: "Quiet kitchen with timber fronts, plaster walls and a single open shelf",
    title: "Kitchen and bathroom architects",
    intro: "Small rooms, many trades. A bathroom can see a plumber, electrician, waterproofer, tiler, joiner, plasterer and painter in six square metres. Good drawings keep them out of each other's way.",
    parts: [
      { title: "Leave the drain alone", text: "Keeping the toilet where it is can save thousands. We move it only when the room really improves." },
      { title: "Storage before style", text: "We count your pots. It takes ten minutes and changes every drawer." },
      { title: "Steam and smell", text: "Fans that lead outside, windows that open, and grout nobody has to scrub." },
    ],
    time: "9 to 14 months, all stages",
    permit: "Interior work rarely needs a planning permit. Moving walls or structure needs a building permit, and waterproofing should be signed off before the tiles go on.",
    fits: ["The rest of the house works", "You want one or two rooms done properly", "You have a second tap to use for ten weeks"],
    notFor: "If you only need new doors on old cabinets, call a joiner. We will give you two names.",
    projects: ["kew-edwardian", "brunswick-east-house"],
  },
  {
    slug: "interiors",
    name: "Interiors",
    icon: SofaIcon,
    line: "Joinery, light, colour and materials that hold up to children, dogs and forty degree days.",
    points: ["Built in joinery", "Lighting and power plan", "Materials you can repair"],
    price: "From A$60k fit out",
    photo: "shelves",
    alt: "Corner of a living room with open shelves, ceramics, books and warm evening light",
    title: "Residential interiors",
    intro: "Priya leads our interiors. She starts with how the house is used on a Tuesday, not on the day it is photographed, and she likes materials that look better after ten years.",
    parts: [
      { title: "Light in layers", text: "One ceiling light per room is a waiting room. We plan low, warm light where people sit and bright light where they chop." },
      { title: "Joinery that stays", text: "Shelves, seats and cupboards built for the wall they stand on. Often it replaces half the furniture." },
      { title: "Samples in your rooms", text: "Colour changes between our studio and your south wall, so we look at every sample in your house at two times of day." },
    ],
    time: "5 to 9 months, all stages",
    permit: "Usually none. In a few heritage places interior controls apply too, and the overlay schedule says so. We check.",
    fits: ["The plan works and the rooms do not", "You are moving into a finished building", "You would rather repair than replace"],
    notFor: "We do not style homes for sale.",
    projects: ["carlton-north-terrace", "brighton-garden-pavilion"],
  },
  {
    slug: "garden-studios",
    name: "Garden studios",
    icon: TreeIcon,
    line: "A small second building for work, guests or a grown up child, with its own door and its own quiet.",
    points: ["Studios and small second homes", "Laneway access", "Heating, cooling, acoustic walls"],
    price: "From A$140k build",
    photo: "studio-desk",
    alt: "Dark timber garden studio with a long desk, shelves and a roof window",
    title: "Garden studios and small second homes",
    intro: "Fifteen steps from the back door is far enough to feel like leaving the house. A studio can be an office, a workshop or a place for your mother that is not your spare room.",
    parts: [
      { title: "Room or home", text: "A studio without a kitchen follows one set of rules, a small second home another. Decide this before you decide the size." },
      { title: "Services", text: "Water, sewer and power to the back of a block can cost as much as a wall of the building. We trace them first." },
      { title: "The view back", text: "You will look at this building from the kitchen every day. It should be good from there too." },
    ],
    time: "10 to 15 months, all stages",
    permit: "Victoria has made small second homes much easier, and often no planning permit is needed on blocks of 300 m² or more. Size limits have changed recently and overlays add conditions. A building permit is always required.",
    fits: ["You have a lane or a side path", "You need quiet more than space", "Family is moving closer"],
    notFor: "If the only free spot is under a large tree, the roots win.",
    projects: ["brighton-garden-pavilion", "thornbury-corner"],
  },
  {
    slug: "energy-retrofits",
    name: "Energy retrofits",
    icon: SunIcon,
    line: "Make a cold house warm without changing how it looks: seal, insulate, shade, then electrify.",
    points: ["Draught and heat loss survey", "Insulation and window plan", "All electric heating and hot water"],
    price: "From A$45k works",
    photo: "solar-roof",
    alt: "Solar panels on a red tiled roof under a blue sky with light cloud",
    title: "Energy retrofits for old homes",
    intro: "An old weatherboard can leak as much air as a window left open all year. Fixing that is not glamorous, and nobody will photograph it. You will notice on the first cold morning.",
    parts: [
      { title: "Measure", text: "A fan in the front door and a thermal camera show where the heat goes. It is rarely where people think." },
      { title: "In the right order", text: "Seal, insulate, shade, and only then buy the heat pump. A leaky house needs a machine twice the size." },
      { title: "Old walls must breathe", text: "Solid brick and timber handle moisture in their own way. The wrong insulation traps it, so we choose materials wall by wall." },
    ],
    time: "3 to 8 months, all stages",
    permit: "Work inside is often permit free. Solar panels or new windows that can be seen from the street may need a permit in a Heritage Overlay.",
    fits: ["The plan is fine, the bills are not", "You want to stay through the work", "A bigger renovation is years away"],
    notFor: "If the house will be rebuilt within three years, save the money for that.",
    projects: ["carlton-north-terrace", "flinders-coastal-house"],
  },
];

export const serviceBySlug = (slug = "") => services.find((s) => s.slug === slug);
export const servicePath = (s: Service) => `/services/${s.slug}`;
