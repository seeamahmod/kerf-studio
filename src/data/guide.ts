export type Chapter = { id: string; title: string; text: string[]; list: { title: string; items: string[] } };

export const chapters: Chapter[] = [
  {
    id: "start",
    title: "Decide what is wrong",
    text: ["Most people start with a solution: an extension, a second storey, an island bench. Start with the problem. Cold, dark, noisy, one bathroom, nowhere to put a school bag.", "Write down five moments in a week when the house annoys you. If three of them happen in the same place, you have found your project, and it may be smaller than you think."],
    list: { title: "Before you call anybody", items: ["Five annoying moments, with the time of day", "The rooms you would not change", "The number you cannot pass", "How long you plan to stay"] },
  },
  {
    id: "address",
    title: "Look up your address",
    text: ["Planning rules in Victoria follow the address. VicPlan, the state's free map, shows the zone and every overlay on your block. It takes five minutes.", "A Heritage Overlay does not stop a renovation. It means a planning permit for most demolition and for visible changes. Blocks under 300 m² in residential zones usually need a planning permit for an extension too. Your council can confirm both."],
    list: { title: "Write down", items: ["Zone and overlays", "Lot size in square metres", "Which side is north", "Easements and sewers on your title plan"] },
  },
  {
    id: "money",
    title: "Set the real budget",
    text: ["The build is the biggest part, not the only part. Add design fees, other consultants, permits, a contingency and rent while you are out.", "As a rule of thumb on our projects, take your total and spend no more than 75 to 80 percent of it on the build. If that number feels too small, change the project now. It never gets cheaper later."],
    list: { title: "Typical 2026 build costs on this site", items: ["Rear extension, 30 to 50 m²: A$450k to A$750k", "Heritage renovation with new space: A$600k to A$1.1m", "New home, 220 to 320 m²: A$1.2m to A$2.4m", "Contingency for an old house: 10 percent"] },
  },
  {
    id: "light",
    title: "Follow the sun",
    text: ["In Melbourne the good light comes from the north. At midday in June the sun stands about 29 degrees high and reaches four or five metres into a room through tall glass. In December it stands about 76 degrees high, and a modest eave keeps most of it out.", "West sun is low, hot and late. Give it a tree, a screen or a small window."],
    list: { title: "Test it yourself", items: ["Photograph each room at 9, 12 and 3", "Do it once in winter if you can wait", "Mark on a plan where the sun lands", "Put the room you use most in that spot"] },
  },
  {
    id: "team",
    title: "Choose who helps",
    text: ["In Victoria the title architect is protected. You can look up any name on the public register of the Architects Registration Board of Victoria. Building designers are a separate, also registered group, and many are very good.", "Whoever you choose, ask to visit a finished house and speak to the owner without the designer in the room."],
    list: { title: "Good questions", items: ["What went wrong on your last job?", "Who visits the site, and how often?", "Is the fee fixed, and for which stages?", "What would you not do in our house?"] },
  },
  {
    id: "permits",
    title: "Two different permits",
    text: ["A planning permit asks: may you build this here? A council decides. A building permit asks: is it safe and does it meet the code? A registered building surveyor decides. Some projects need only the second, many need both, and the planning permit comes first.", "Talk to the people next door before the council writes to them. It is good manners, and it often saves weeks."],
    list: { title: "Usual delays", items: ["Missing survey or title documents", "Requests for more information", "Objections from neighbours", "Drawings that do not match each other"] },
  },
  {
    id: "builder",
    title: "Compare builders properly",
    text: ["Three prices for the same drawings can differ by a third. Usually the cheap one has left something out. Compare the lists, not the totals, and look at the allowances for tiles, joinery and excavation.", "Check that the builder is registered, see the Home Warranty Notice of Cover, and read the contract with somebody who has read one before."],
    list: { title: "Before you sign", items: ["Registration checked online", "Home Warranty Notice of Cover for your address", "Start date, end date and what happens after it", "A list of everything that is only an allowance"] },
  },
  {
    id: "dust",
    title: "Survive the build",
    text: ["If the house is from before 1990, have it tested for asbestos before anyone cuts a wall. Old paint can contain lead, so no dry sanding.", "Plan one meeting a week at the same time, with one person who decides. Take photographs of every wall before the plaster goes on. You will want to know where the pipes are."],
    list: { title: "Living nearby", items: ["A kitchen that works somewhere, even a small one", "Doors taped, vents covered", "One key for the builder, not three", "A weekend away in the week of the floor sanding"] },
  },
];
