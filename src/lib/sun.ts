/* Where the sun stands over Melbourne, and the patch of light it throws through a north facing opening.
 * Plans are drawn with north at the top: x runs east, y runs south, all in metres. */

export type Season = "winter" | "summer";
export type Opening = { x1: number; x2: number; y: number };
type Point = [x: number, y: number];

const rad = Math.PI / 180;
const latitude = -37.8 * rad;
/** Tilt on the June and December solstices */
const declination: Record<Season, number> = { winter: 23.44 * rad, summer: -23.44 * rad };

const HEAD = 2.6; // height of the glass
const EAVE = 0.75; // depth of the eave above it

/** Direction towards the sun at a solar hour (12 = the sun is due north). */
export function sunAt(hour: number, season: Season) {
  const h = (hour - 12) * 15 * rad;
  const d = declination[season];
  return {
    east: -Math.cos(d) * Math.sin(h),
    north: Math.cos(latitude) * Math.sin(d) - Math.sin(latitude) * Math.cos(d) * Math.cos(h),
    up: Math.sin(latitude) * Math.sin(d) + Math.cos(latitude) * Math.cos(d) * Math.cos(h),
  };
}

export const sunHeight = (hour: number, season: Season) => Math.round(Math.asin(sunAt(hour, season).up) / rad);

/** Corners of the light on the floor, or null when the eave or the hour keeps the sun out. */
export function patch({ x1, x2, y }: Opening, hour: number, season: Season): Point[] | null {
  const { east, north, up } = sunAt(hour, season);
  if (up < 0.05 || north < 0.02) return null;
  const top = HEAD - (EAVE * up) / north;
  if (top <= 0) return null;
  const dx = (-east / up) * top;
  const dy = (north / up) * top;
  return [[x1, y], [x2, y], [x2 + dx, y + dy], [x1 + dx, y + dy]];
}

export const clock = (hour: number) => {
  const minutes = Math.round((hour * 60) / 15) * 15;
  const h = Math.floor(minutes / 60);
  return `${h > 12 ? h - 12 : h}:${String(minutes % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};
