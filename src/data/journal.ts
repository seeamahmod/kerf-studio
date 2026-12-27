import type { PhotoName } from "./photos";

export type Article = { slug: string; title: string; topic: string; date: string; iso: string; minutes: number; author: string; photo: PhotoName; alt: string; lead: string; body: { title: string; text: string[] }[]; service: string };

export const articles: Article[] = [
  {
    slug: "north-light-in-melbourne", title: "What north light really does to a room", topic: "Light", date: "2 December 2026", iso: "2026-12-02", minutes: 5, author: "Mia Kowalski", photo: "sun-chair", alt: "Armchair and a large plant in strong window light and shadow", service: "rear-extensions",
    lead: "Everybody asks for north light. Fewer people ask what it does at four in the afternoon in January. A short lesson with two numbers.",
    body: [
      { title: "Two numbers", text: ["At midday on the shortest day of the year the sun stands about 29 degrees above the horizon in Melbourne. On the longest day it stands about 76 degrees. Everything in a north facing room follows from the gap between those two.", "Through a door 2.6 metres high, the June sun reaches more than four metres across the floor. The December sun barely gets past the door mat. An eave of 70 or 80 centimetres cuts even that."] },
      { title: "Why west is different", text: ["In the late afternoon the summer sun is in the west and low, so an eave does nothing. It goes straight under and lands on your sofa. West glass needs something upright: a tree, a screen, a blind on the outside.", "East is kinder. Morning sun is just as low but it arrives when the house is cool."] },
      { title: "What if the back faces south", text: ["Half the houses in any street have that problem. Then we let light in from above or from the side: a small court between old and new, a strip of high windows, a rooflight with a blind on it.", "South light is not bad light. It is even and quiet, and painters pay for it. It just does not warm your feet."] },
      { title: "Try it at home", text: ["Put a piece of tape on the floor where the sun stops at noon. Do it again in three months. After a year you know more about your house than most drawings will tell you."] },
    ],
  },
  {
    slug: "heritage-overlay-explained", title: "A heritage overlay is not a museum rope", topic: "Permits", date: "14 November 2026", iso: "2026-11-14", minutes: 6, author: "Sam Whitfield", photo: "weatherboard", alt: "Corner of an old weatherboard house with a timber porch in evening light", service: "heritage-renovations",
    lead: "People ring us in a low voice and say: we have an overlay. As if it were a diagnosis. It is a rule about change, and most of the time change is allowed.",
    body: [
      { title: "What it does", text: ["A Heritage Overlay is part of the council's planning scheme. It covers single houses or whole streets. Inside it, you usually need a planning permit to demolish something, to build, and to change the outside. In some places paint colours or trees are covered as well.", "It normally says nothing about your kitchen. Interior controls exist, but only for a small number of places, and the schedule to the overlay lists them."] },
      { title: "The grading matters", text: ["Councils grade buildings, often as individually significant, contributory or not contributory. A contributory house adds to the street without being special on its own. That usually means: keep the front, be sensible at the back.", "Look up your grading before you fall in love with a drawing."] },
      { title: "What gets approved", text: ["Work that the street cannot see, or can only see if it tries. New parts that look new, sit lower than the old roof and do not copy its details badly. Repairs that use the same material.", "What gets refused is mostly the opposite: a big box above the ridge, a missing chimney, a front fence from another century."] },
      { title: "Small works", text: ["Councils publish exemptions for minor changes, and the list is longer than people expect. They also change: late in 2025 the City of Yarra drafted a wider one. Read the version in force for your own council, or ring them. They pick up."] },
    ],
  },
  {
    slug: "where-the-money-goes", title: "Where A$600,000 goes", topic: "Money", date: "28 October 2026", iso: "2026-10-28", minutes: 5, author: "Daniel Osei", photo: "scale-ruler", alt: "Metal scale ruler lying across a detail drawing", service: "rear-extensions",
    lead: "Forty square metres, one kitchen, one bathroom. Here is the bill for an example extension, in the order in which it hurts.",
    body: [
      { title: "The part you will never see", text: ["Before anything stands up, about an eighth of the money has gone: demolition, a bin every week, scaffolding, footings, a drain that was not where the drawing said.", "Then the shell. Structure, roof and windows take about a third. Large sliding doors alone can cost as much as a small car."] },
      { title: "The part you will see every day", text: ["Kitchen, bathroom and built in cupboards take almost a quarter. This is where owners can really steer. A stone bench or a laminate one is a decision worth thousands, and both hold a cup.", "Power, water, heating and cooling take about a sixth. Nobody has ever shown a guest their switchboard, but this is the wrong place to save."] },
      { title: "Why small is not cheap", text: ["A 30 square metre extension still needs a kitchen, a crane, an engineer and a permit. That is why the price for each square metre goes up as the building gets smaller. Making a plan 10 percent smaller does not make it 10 percent cheaper."] },
      { title: "Three savings that work", text: ["Keep the wet rooms where they are. Make the roof one simple shape. Decide everything before the first day on site. The third one is free, and it is the hardest."] },
    ],
  },
  {
    slug: "living-through-the-dust", title: "Living through the dust", topic: "Building", date: "9 October 2026", iso: "2026-10-09", minutes: 4, author: "Daniel Osei", photo: "dusty-window", alt: "Sunbeams in a dusty brick room with bare walls", service: "kitchens-and-bathrooms",
    lead: "Can we stay in the house? The most common question after the price. The answer is yes, for some of it, if you plan it like a camping trip.",
    body: [
      { title: "What you need", text: ["One tap, one toilet, one door that seals, one room nobody works in. If the builder cannot promise all four for a certain week, book somewhere else for that week.", "Set up a small kitchen before the big one goes. A bench, a kettle, an electric hob, the old fridge. You will eat more toast than you think."] },
      { title: "The loud weeks", text: ["Demolition is loud and short. Floor sanding is loud and gets into bread. Plaster sanding is quiet and gets into everything. Waterproofing smells. These four are the weeks to visit your sister."] },
      { title: "Old houses, old materials", text: ["A house built before 1990 is likely to contain asbestos somewhere: eaves, wet area walls, old vinyl. Have it surveyed before the work starts, and let licensed people take it out. Old paint can contain lead, so it is not a weekend job with a sander either.", "This is the one part where we never suggest saving."] },
      { title: "The good part", text: ["If you stay close you see the frame go up, and you can walk through a room that is only lines of timber. Bring a chair. Sit where the table will be. It is the best hour of the project."] },
    ],
  },
  {
    slug: "seven-stars-explained", title: "Seven stars, and why we draw for eight", topic: "Energy", date: "17 September 2026", iso: "2026-09-17", minutes: 5, author: "Grace Liu", photo: "new-home", alt: "Modern house with a deep roof edge above a green lawn", service: "new-family-homes",
    lead: "New homes in Victoria need at least seven stars. It sounds like a hotel. It is a computer model of how much heating and cooling your house will need.",
    body: [
      { title: "What a star is", text: ["The Nationwide House Energy Rating Scheme, NatHERS, gives a home from zero to ten stars. An assessor puts the plan, the walls, the glass and the climate into software. Ten stars means hardly any heating or cooling. Many old houses in Melbourne sit at two or below.", "Since 1 May 2024 new homes in Victoria must reach seven, and meet a budget for the whole home that counts hot water, heating, lights and pool pumps too."] },
      { title: "And for renovations", text: ["Extensions follow the same code, but how much of the old house has to improve depends on how big the change is. The building surveyor decides. Ask that question at the start, because it can add windows and insulation to rooms you did not plan to touch."] },
      { title: "Why eight", text: ["Seven on paper has no room for life. Somebody picks a different window, a wall moves, the assessor runs the numbers again and you are at 6.8 with the frame standing. We draw for eight and end up safely above the line."] },
      { title: "What helps most", text: ["In this order: turn the living rooms north, keep glass to the west small, insulate without gaps, choose good frames, seal the leaks. None of it can be seen in a photo."] },
    ],
  },
  {
    slug: "how-to-choose-a-builder", title: "How to choose a builder, slowly", topic: "Building", date: "21 August 2026", iso: "2026-08-21", minutes: 5, author: "Sam Whitfield", photo: "carpenter", alt: "Carpenter working at a bench inside a new timber frame", service: "new-family-homes",
    lead: "You will speak with this person more often than with your parents for a year. Price matters. So does whether they ring back.",
    body: [
      { title: "Three, not six", text: ["A serious price takes a builder two or three weeks of evenings. If they hear that five others are doing the same, the good ones politely decline. We ask three, and we tell them so."] },
      { title: "Read what is missing", text: ["Put the prices side by side, line by line. The lowest total often has a small allowance for tiles, or no painting, or a note on page nine about rock. Fill the gaps with the same numbers for everybody and look again. The order often changes."] },
      { title: "Go and look", text: ["Visit a job in the middle, not at the end. Is it swept? Is timber off the ground? Do people say hello? A tidy site is not decoration. It is how someone thinks."] },
      { title: "The paperwork", text: ["Check the registration with the Building and Plumbing Commission, which took over from the Victorian Building Authority. Since 1 July 2026 domestic work above A$20,000 needs Home Warranty cover, so ask for the Notice of Cover with your address on it.", "The law on domestic building contracts has been reformed as well, with changes due by December 2026. Use a current contract form, not one a cousin saved in 2019."] },
    ],
  },
  {
    slug: "small-second-homes", title: "The small house at the end of the garden", topic: "Permits", date: "30 July 2026, updated November 2026", iso: "2026-07-30", minutes: 4, author: "Mia Kowalski", photo: "wood-desk", alt: "Quiet room with a timber desk, a plant and two framed pictures", service: "garden-studios",
    lead: "Granny flat, studio, second dwelling. Victoria has made them much easier to build. A few details still catch people out.",
    body: [
      { title: "The short version", text: ["A small second home behind an existing house often needs no planning permit now, if the block is 300 square metres or more and there is no flood, bushfire or similar overlay. A building permit is always needed.", "The size limit was 60 square metres for years. In October 2026 the state planning rules raised it to 80. Older leaflets still say 60, so check the date on whatever you read."] },
      { title: "Studio or home", text: ["A second home has a kitchen, a bathroom and somebody living in it. A studio is a room in the garden. The rules are different, and so are the prices: water and sewer to the back fence can cost more than the kitchen they serve."] },
      { title: "Overlays", text: ["In a Heritage Overlay there are extra conditions on height and colour. That sounds strict, but a low, dark, simple building at the end of a garden usually looks better anyway."] },
      { title: "Be kind to the garden", text: ["Fifty square metres of house needs a path, a drain and some space around it. On a small block that is the whole garden. Draw it at full size on the grass with a hose before you decide."] },
    ],
  },
  {
    slug: "how-to-read-a-floor-plan", title: "How to read a floor plan before you pay for one", topic: "Design", date: "11 June 2026", iso: "2026-06-11", minutes: 4, author: "Grace Liu", photo: "plan-compass", alt: "Plan drawing with a compass lying on it in low sun", service: "interiors",
    lead: "Most mistakes we are asked to fix were visible on paper. You do not need training to see them. You need a pencil and ten minutes.",
    body: [
      { title: "Find north", text: ["There should be an arrow. If there is none, ask why. Then look at which rooms have it. If north belongs to the garage and the laundry, stop there."] },
      { title: "Walk with a pencil", text: ["Draw your way from the front door to the kettle. Then from the bed to the bathroom at night, and from the car to the fridge with four bags. Lines that cross the middle of a sofa are a warning."] },
      { title: "Open every door", text: ["Doors on plans are thin arcs that are easy to miss. Check that two of them do not fight, and that the fridge can open. Then put the bed in the bedroom, with a table on each side. Bedrooms on brochures are often drawn with very small beds."] },
      { title: "Count the metres you only walk on", text: ["Colour in every corridor. Anything above a tenth of the house deserves a question. A corridor costs as much to build as a room, and nobody has ever had dinner in one."] },
    ],
  },
];

export const articleBySlug = (slug = "") => articles.find((a) => a.slug === slug);
export const articlePath = (a: Article) => `/journal/${a.slug}`;
