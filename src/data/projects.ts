import type { PhotoName } from "./photos";
import type { PlanName } from "./plans";

export type ProjectKind = "renovation" | "extension" | "new";
type Shot = { photo: PhotoName; alt: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  type: string;
  year: number;
  suburb: string;
  council: string;
  /** Build cost in thousands of A$, GST included, our fee not */
  build: number;
  months: number;
  line: string;
  photo: PhotoName;
  alt: string;
  /** Card width in the home page carousel */
  card: "wide" | "middle" | "narrow";
  brief: string;
  before: string;
  changes: { title: string; text: string }[];
  added: string;
  stars: string;
  timeline: { when: string; what: string }[];
  lesson: string;
  gallery: Shot[];
  plan: PlanName;
  planNote: string;
  service: string;
};

export const projects: Project[] = [
  {
    slug: "brunswick-east-house",
    name: "Brunswick East House",
    kind: "renovation",
    type: "Heritage renovation",
    year: 2025,
    suburb: "Brunswick East",
    council: "Merri-bek City Council",
    build: 720,
    months: 14,
    line: "A dark 1920s bungalow turned into one long light filled kitchen and living room.",
    photo: "brunswick-living",
    alt: "Open kitchen and living room with a terrazzo bench, timber ceiling and a glass wall to a courtyard garden",
    card: "wide",
    brief: "Two teachers, two teenagers and a kitchen for one person. They wanted a room where four people can cook, study and argue at the same time, and they wanted to keep the bungalow front their street knows.",
    before: "The back third of the house was a lean-to from the 1970s with a 2.1 metre ceiling. It faced north and still needed the lights on at lunch, because the laundry and toilet had the good wall.",
    changes: [
      { title: "The lean-to went", text: "We moved the laundry to the dark middle of the house and gave the whole north wall to the kitchen and living room." },
      { title: "One bench, five metres", text: "The terrazzo bench does the job of a table, a desk and a sideboard, so the room needs less furniture." },
      { title: "A ceiling that carries light", text: "The timber ceiling slopes up to the glass. Winter sun reaches the back wall by mid morning." },
    ],
    added: "28 m² added",
    stars: "6.8 stars, new part and old part together",
    timeline: [
      { when: "February 2024", what: "First visit and measure" },
      { when: "August 2024", what: "Permits and tender done" },
      { when: "September 2024", what: "Lean-to demolished" },
      { when: "November 2025", what: "Family back in" },
    ],
    lesson: "The stumps under the front rooms were worse than the first inspection showed. The contingency paid for them, and there was nothing left of it at the end.",
    gallery: [
      { photo: "brunswick-bench", alt: "Long timber kitchen drawers under a dark stone bench and an open shelf", caption: "Drawers instead of cupboards. Nothing lives at the back of a shelf any more." },
      { photo: "brunswick-shelf", alt: "Low timber cabinet with ceramics in a patch of window light", caption: "Eleven in the morning, in July." },
    ],
    plan: "brunswick",
    planNote: "The new room takes the full width of the block. The three bedrooms at the front did not move.",
    service: "heritage-renovations",
  },
  {
    slug: "flinders-coastal-house",
    name: "Flinders Coastal House",
    kind: "new",
    type: "New home",
    year: 2024,
    suburb: "Flinders",
    council: "Mornington Peninsula Shire",
    build: 1900,
    months: 22,
    line: "A low timber house tucked into the tea trees, built to 8.2 star energy.",
    photo: "flinders-house",
    alt: "Low black timber house with large windows among coastal tea trees at sunset",
    card: "middle",
    brief: "A couple moving out of the city for good. One level, no lawn, three places to sit out of the wind, and a house that does not announce itself from the beach track.",
    before: "The block held a fibro shack that had moved with the dunes for sixty years. It could not be saved, but it had worked out the best spot to sit, and we kept that spot.",
    changes: [
      { title: "Built between the trees", text: "We surveyed every tea tree before drawing a wall. The plan bends twice to leave the old ones standing." },
      { title: "Black timber, no paint", text: "Charred cladding goes grey slowly and never needs a ladder." },
      { title: "A deck for each wind", text: "North deck for the morning, a small west deck for the evening, and a door to close when the southerly arrives." },
    ],
    added: "212 m² new house",
    stars: "8.2 stars",
    timeline: [
      { when: "May 2022", what: "Site and tree survey" },
      { when: "January 2023", what: "Permits granted" },
      { when: "March 2023", what: "Shack removed, slab poured" },
      { when: "December 2024", what: "Keys and first swim" },
    ],
    lesson: "Trades travel to Flinders, and travel is a line in every quote. We now price coastal work with a separate allowance for it from the first meeting.",
    gallery: [
      { photo: "flinders-table", alt: "Dining table with four chairs in a corner of tall dark framed windows", caption: "The dining corner looks over the tree tops, not at the neighbours." },
      { photo: "flinders-bath", alt: "Calm bathroom with a stool, timber cabinet and a big window to the garden", caption: "The bathroom window faces only garden, so it has no blind." },
    ],
    plan: "flinders",
    planNote: "Living rooms and the main bedroom share the north side. Bunks and study take the cooler south.",
    service: "new-family-homes",
  },
  {
    slug: "kew-edwardian",
    name: "Kew Edwardian",
    kind: "renovation",
    type: "Renovation",
    year: 2024,
    suburb: "Kew",
    council: "City of Boroondara",
    build: 540,
    months: 11,
    line: "Three cramped wet areas rebuilt as one calm bathroom under a round skylight.",
    photo: "kew-bath",
    alt: "Bathroom with a stone tub under a round skylight, green tiles and a timber vanity",
    card: "narrow",
    brief: "Keep the house, fix the upstairs. The owners liked every room except the ones with taps in them.",
    before: "A bathroom from 1984, a separate toilet and a laundry in a former sleepout. All three had windows the size of a tea towel, and one leaked into the dining room ceiling.",
    changes: [
      { title: "Three rooms became two", text: "One generous bathroom and one laundry, with all the pipes in a single new wall." },
      { title: "Light from above", text: "The round skylight brings daylight in without a window onto the neighbour's stairs." },
      { title: "Old joinery, reused", text: "The doors are the original ones, stripped, repaired and hung again." },
    ],
    added: "No floor area added",
    stars: "Not rated, only the roof space above the works was insulated",
    timeline: [
      { when: "April 2023", what: "Brief and budget" },
      { when: "October 2023", what: "Building permit" },
      { when: "November 2023", what: "Strip out begins" },
      { when: "September 2024", what: "Finished, with a dry ceiling below" },
    ],
    lesson: "The family lived downstairs for the whole job. It saved rent and cost patience. We would suggest moving out for the six loudest weeks.",
    gallery: [
      { photo: "kew-shower", alt: "Plaster shower niche with a timber stool in soft side light", caption: "The shower has a ledge to sit on and one shelf, which turned out to be enough." },
      { photo: "kew-basin", alt: "Stone basin below a timber framed mirror beside an old sash window", caption: "The guest basin sits by one of the original sash windows." },
    ],
    plan: "kew",
    planNote: "Upstairs at the rear. The bathroom window faces north over the garden, the skylight does the rest.",
    service: "kitchens-and-bathrooms",
  },
  {
    slug: "fitzroy-north-house",
    name: "Fitzroy North House",
    kind: "extension",
    type: "Rear extension",
    year: 2025,
    suburb: "Fitzroy North",
    council: "City of Yarra",
    build: 640,
    months: 13,
    line: "An 1891 terrace that keeps its front rooms and gains a brick kitchen in the garden.",
    photo: "fitzroy-after",
    alt: "Pale brick two storey extension with timber screens behind an old terrace, seen from a native garden",
    card: "wide",
    brief: "Linh and Tom Nguyen loved the front of their terrace and ate dinner in shifts at the back of it. They asked for one table that fits everybody, and for the old gum tree to stay.",
    before: "A weatherboard lean-to with a rusting roof, a step down that everyone tripped on, and one small window. The garden was behind it and nobody could see it.",
    changes: [
      { title: "Brick that belongs", text: "Pale recycled brick, laid the way the old chimneys are. New from close up, quiet from the lane." },
      { title: "Timber that moves", text: "The screens slide across the upstairs window on summer afternoons and park out of sight in winter." },
      { title: "The gum came first", text: "An arborist set the edge of the footings. We drew the house to that line." },
    ],
    added: "42 m² added",
    stars: "7.5 stars",
    timeline: [
      { when: "June 2023", what: "First visit, tree report ordered" },
      { when: "January 2024", what: "Heritage and planning permit" },
      { when: "February 2024", what: "Building starts" },
      { when: "March 2025", what: "Completed, A$12k under budget" },
    ],
    lesson: "The money left over came from one decision: we kept the old bathroom where it was. Moving a drain costs more than most tiles.",
    gallery: [
      { photo: "fitzroy-kitchen", alt: "Kitchen with timber cabinets, a long table and daylight from a rooflight", caption: "A long rooflight runs where the old wall stood, so the middle of the house has daylight too." },
      { photo: "family", alt: "A couple and their young daughter sitting on the deck steps of their home", caption: "Linh, Tom and their daughter on the back steps, the most used seat in the house." },
    ],
    plan: "fitzroy",
    planNote: "The front rooms and the hall are from 1891. A small court between old and new lets light into both.",
    service: "rear-extensions",
  },
  {
    slug: "thornbury-corner",
    name: "Thornbury Corner",
    kind: "new",
    type: "New home",
    year: 2025,
    suburb: "Thornbury",
    council: "City of Darebin",
    build: 1350,
    months: 16,
    line: "A compact brick and timber house on a block that was sold as too small.",
    photo: "thornbury-street",
    alt: "Two storey house with a timber upper floor over pale brick, seen from the front path",
    card: "narrow",
    brief: "A family of four with a narrow corner block and a firm number. They would rather have fewer rooms that work than one more that does not.",
    before: "A burnt out garage and a lot of fennel. No house, no heritage, and a sewer running exactly where the first owner had wanted to build.",
    changes: [
      { title: "Up, not out", text: "Bedrooms went upstairs so the ground floor could be one long room with a garden at the end." },
      { title: "The timber box", text: "The upper floor leans out over the front door and gives the porch its roof." },
      { title: "No corridor", text: "The stair sits in the middle and every room opens off it. That saved about nine square metres." },
    ],
    added: "224 m² new house",
    stars: "8.1 stars",
    timeline: [
      { when: "March 2023", what: "Planning study for the block" },
      { when: "December 2023", what: "Permits" },
      { when: "February 2024", what: "Footings over the sewer" },
      { when: "June 2025", what: "Moved in" },
    ],
    lesson: "Building close to a sewer needed the water company's consent, and that took longer than the planning permit. Now we ask for asset plans in week one.",
    gallery: [
      { photo: "thornbury-dining", alt: "Dining room with a woven lamp, yellow chairs and sliding doors open to the garden", caption: "The dining end, with the doors parked and the winter sun in." },
      { photo: "thornbury-stair", alt: "Plain plaster stair with window light falling across the steps", caption: "A tall window over the stair, because everyone passes it ten times a day." },
    ],
    plan: "thornbury",
    planNote: "Garden to the north, street to the south. The kitchen borrows light from the living room in front of it.",
    service: "new-family-homes",
  },
  {
    slug: "northcote-roof-rooms",
    name: "Northcote Roof Rooms",
    kind: "extension",
    type: "Second storey addition",
    year: 2024,
    suburb: "Northcote",
    council: "City of Darebin",
    build: 560,
    months: 10,
    line: "Two bedrooms and a bathroom in the roof of a weatherboard that had no garden to spare.",
    photo: "northcote-attic",
    alt: "Large attic bedroom with roof windows, exposed white beams and a wall of books",
    card: "middle",
    brief: "A third child on the way and a yard already as small as a yard can be. They did not want to lose the lemon tree.",
    before: "Two bedrooms, one with a cot in the wardrobe. Above them sat a high tiled roof with nothing in it but a possum and some old carpet.",
    changes: [
      { title: "Into the roof", text: "The new floor stays behind the ridge line, so the front of the house looks the same from the footpath." },
      { title: "Steel in one day", text: "The beams came in by crane on a Tuesday. The family slept at home that night." },
      { title: "Roof windows, shaded", text: "Each one has an outside blind. Roof glass without shade is an oven in January." },
    ],
    added: "46 m² added",
    stars: "7.0 stars for the new storey",
    timeline: [
      { when: "February 2023", what: "Structure check in the roof" },
      { when: "September 2023", what: "Permits" },
      { when: "November 2023", what: "Roof off, tarp on" },
      { when: "August 2024", what: "Finished before the baby could crawl" },
    ],
    lesson: "It rained on the open roof twice. The builder's tarp held, but the plaster in one front room had to be redone. We now price a full scaffold roof as an option.",
    gallery: [
      { photo: "northcote-hall", alt: "Hall with a long skylight, green wall and planters on a pale floor", caption: "Downstairs, a new skylight at the foot of the stair lights a hall that had none." },
      { photo: "pale-room", alt: "Pale room with a tall curtain and tree shadows on the wall", caption: "The spare room gets the last sun of the day." },
    ],
    plan: "northcote",
    planNote: "The roof storey only. Both bedrooms face north, away from the street.",
    service: "second-storey-additions",
  },
  {
    slug: "carlton-north-terrace",
    name: "Carlton North Terrace",
    kind: "renovation",
    type: "Heritage renovation",
    year: 2023,
    suburb: "Carlton North",
    council: "City of Yarra",
    build: 460,
    months: 9,
    line: "A full restoration of hall, stair and dining room, with the new work kept out of sight.",
    photo: "carlton-hall",
    alt: "Old hall with a white timber staircase, chequered floor tiles and a dark hall table",
    card: "narrow",
    brief: "The owner grew up here. She did not want a new house behind an old front, she wanted the old one to stop falling apart.",
    before: "Forty years as a share house. Five layers of paint on the stair, chequered tiles under glued carpet, and one power point per room.",
    changes: [
      { title: "Repair before replace", text: "Of 38 stair balusters, 31 are original. The other seven were turned to match by a joiner in Preston." },
      { title: "Hidden warmth", text: "Insulation under the floor and in the roof, draught seals on every door, and an electric heat pump. Nothing shows." },
      { title: "One honest new thing", text: "The kitchen window is wider than it was in 1888, and it does not pretend otherwise." },
    ],
    added: "No floor area added",
    stars: "5.4 stars, up from 1.9",
    timeline: [
      { when: "January 2022", what: "Paint and plaster survey" },
      { when: "August 2022", what: "Heritage permit for the window" },
      { when: "October 2022", what: "Floors up" },
      { when: "July 2023", what: "Carpet gone for good" },
    ],
    lesson: "Restoration is slow work by few people. The tiler was booked four months ahead, and the job waited for him.",
    gallery: [
      { photo: "carlton-landing", alt: "Upstairs landing with a polished timber floor and a tall window behind the stair post", caption: "The landing, after two weeks of sanding by hand around the post." },
      { photo: "carlton-dining", alt: "Dining table with linen cloth and candles in warm side light", caption: "The dining room kept its proportions and its slightly crooked north wall." },
    ],
    plan: "carlton",
    planNote: "Every wall stayed. The only change on the plan is the wider kitchen opening to the court.",
    service: "heritage-renovations",
  },
  {
    slug: "brighton-garden-pavilion",
    name: "Brighton Garden Pavilion",
    kind: "extension",
    type: "Rear extension",
    year: 2023,
    suburb: "Brighton",
    council: "Bayside City Council",
    build: 780,
    months: 12,
    line: "A long glass room set in the garden, joined to the old house by a short link.",
    photo: "brighton-pavilion",
    alt: "Garden room with full height glass and a timber screen above, reflecting trees",
    card: "wide",
    brief: "The house had eleven rooms and no good one. Two grandparents wanted a place for Sunday lunch for sixteen, on one level.",
    before: "A formal sitting room that nobody sat in, and a paved yard that got so hot in summer the dog refused to cross it.",
    changes: [
      { title: "Apart from the house", text: "The pavilion stands three and a half metres off the old back wall, so both have light on two sides." },
      { title: "A screen for the sun", text: "Timber battens over the glass cut the high summer sun and let the low winter sun under." },
      { title: "Garden for paving", text: "We dug out 70 square metres of concrete. The dog approves." },
    ],
    added: "73 m² added",
    stars: "7.2 stars",
    timeline: [
      { when: "November 2021", what: "Brief over a long lunch" },
      { when: "August 2022", what: "Permits" },
      { when: "October 2022", what: "Concrete out" },
      { when: "September 2023", what: "First lunch for sixteen" },
    ],
    lesson: "This one finished four percent over budget. The glass was ordered before the final drawings to hold a price, and two panes had to be made again.",
    gallery: [
      { photo: "brighton-glass", alt: "Corner of the glass room with a pale ledge and planting along the outside", caption: "The ledge outside is seat height, on purpose." },
      { photo: "brighton-living", alt: "Living room with a dark timber wall, grey sofa and a small dining table", caption: "The timber wall hides a second kitchen, for the lunches." },
    ],
    plan: "brighton",
    planNote: "The pavilion, the link and a courtyard. The old rooms keep their own windows.",
    service: "rear-extensions",
  },
];

export const projectBySlug = (slug = "") => projects.find((p) => p.slug === slug);
export const projectPath = (p: Project) => `/projects/${p.slug}`;
