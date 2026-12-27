import type { PhotoName } from "./photos";

export type Person = { name: string; role: string; photo: PhotoName; about: string; ask: string };

export const team: Person[] = [
  { name: "Grace Liu", role: "Director, Registered architect", photo: "avatar-grace", about: "Started Kerf in 2012 at a kitchen table in Fitzroy. Draws by hand first and has an opinion about every window on Gertrude Street.", ask: "Ask her about winter sun and small blocks." },
  { name: "Sam Whitfield", role: "Director, Heritage lead", photo: "avatar-sam", about: "Trained as a carpenter before he trained as an architect. Can date a skirting board by its profile, and usually does, out loud.", ask: "Ask him what is behind your plaster." },
  { name: "Priya Raman", role: "Associate, Interiors", photo: "avatar-priya", about: "Plans the inside of every house we do, from the light over the sink to the drawer for the lids. Keeps a wall of samples and a very strict bin.", ask: "Ask her why your kitchen feels small." },
  { name: "Daniel Osei", role: "Project architect", photo: "avatar-daniel", about: "Runs jobs on site. He reads the builder's claim against the wall that was really built, every month, and he is not easy to rush.", ask: "Ask him how long it will really take." },
  { name: "Mia Kowalski", role: "Graduate architect", photo: "avatar-mia", about: "Builds the models, runs the sun studies and is working towards registration. Rides to site and knows every steep street in the north.", ask: "Ask her to show you your house in June." },
];
