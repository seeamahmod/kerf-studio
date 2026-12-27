import { CallBand } from "../components/CallBand";
import { Photo, WholePhoto } from "../components/Photo";
import { ButtonLink, ConceptNote, Eyebrow } from "../components/ui";
import type { PhotoName } from "../data/photos";

type Scene = { time: string; title: string; text: string[]; photo: PhotoName; alt: string };

const scenes: Scene[] = [
  { time: "0:00", title: "Dinner in shifts", text: ["The Nguyens bought the terrace in 2017 for its front rooms. The kitchen at the back held two adults, if neither of them opened the oven.", "“We ate in turns,” says Linh. “First our daughter, then whoever was home. We had a dining table for six and it lived in the hall.”"], photo: "fitzroy-before", alt: "Old weatherboard lean-to behind the terrace with a small window and long grass" },
  { time: "0:41", title: "The line around the tree", text: ["The first drawing did not show a house. It showed the old gum and a circle around its roots, because the arborist had been there before us.", "“I thought they had forgotten the kitchen,” says Tom. “Then I saw that the circle was the reason the kitchen would work.”"], photo: "sketching", alt: "Hand sketching a house in pencil over a floor plan" },
  { time: "1:20", title: "Thirteen months", text: ["They rented two streets away and came past every evening. One week in July nothing moved, because the bricks were on a truck in Shepparton.", "“Daniel rang before we could ring him,” says Linh. “He said: this is the bad week, there will only be one.” There were two."], photo: "fitzroy-kitchen", alt: "The finished kitchen with timber cupboards, a long table and a rooflight above" },
  { time: "1:58", title: "One table", text: ["The table from the hall fits. It stands where the lean-to was, and the winter sun reaches it by ten.", "The job came in A$12k under the agreed number. They spent it on the garden, and on a sofa that is, Tom admits, too big."], photo: "fitzroy-after", alt: "Brick extension and native garden in afternoon light" },
];

export const StoryPage = () => (
  <>
    <header className="on-dark bg-ink text-white">
      <div className="wrap grid items-center gap-10 pt-28 pb-16 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:gap-20 lg:pt-36 lg:pb-24">
        <WholePhoto name="family" alt="Tom and Linh Nguyen with their daughter on the back steps" sizes="(width >= 1024px) 480px, 92vw" priority />
        <div className="flex flex-col items-start gap-6">
          <Eyebrow tone="moss">Client story</Eyebrow>
          <h1 className="t-hero lg:text-[72px]">The Nguyens get their table back</h1>
          <p className="t-lead text-lichen">Linh and Tom Nguyen, Fitzroy North House, completed March 2025.</p>
          <p className="max-w-[520px] rounded-chip bg-moss p-5 text-lichen">There is no film yet. This is the story in words and photos, with the times where each scene would be. It takes a little longer than 2:14 to read.</p>
        </div>
      </div>
    </header>
    <ol className="wrap flex flex-col gap-16 py-18 lg:gap-30 lg:py-30">
      {scenes.map((s, i) => (
        <li key={s.time} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          <div data-reveal className={`lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}>
            {s.photo === "sketching" ? (
              <div className="relative aspect-[3/2.6] overflow-hidden rounded-card">
                <Photo name={s.photo} alt={s.alt} sizes="(width >= 1024px) 760px, 92vw" className="object-[50%_65%]" />
              </div>
            ) : (
              <WholePhoto name={s.photo} alt={s.alt} sizes="(width >= 1024px) 760px, 92vw" />
            )}
          </div>
          <div className={`lg:col-span-4 ${i % 2 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-9"}`}>
            <p className="font-medium text-umber tabular-nums">{s.time}</p>
            <h2 className="t-h3 mt-3">{s.title}</h2>
            {s.text.map((t) => (
              <p key={t} className="t-lead mt-4 text-stone">
                {t}
              </p>
            ))}
          </div>
        </li>
      ))}
    </ol>
    <div className="wrap flex flex-wrap items-center justify-between gap-6 pb-18 lg:pb-30">
      <ConceptNote className="max-w-[640px]">Concept content: the Nguyen family, their words and their house are invented, and the photos show other people and places.</ConceptNote>
      <ButtonLink to="/projects/fitzroy-north-house">See the plan and the costs</ButtonLink>
    </div>
    <CallBand title="Where does your table live?" text="If the answer is the hall, we should talk." />
  </>
);
