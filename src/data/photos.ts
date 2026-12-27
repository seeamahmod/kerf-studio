import sizes from "./photo-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });

export type PhotoName = keyof typeof sizes;

export const photo = (name: PhotoName) => {
  const [width, height] = sizes[name];
  const full = files[`../assets/img/${name}.webp`];
  return { full, small: files[`../assets/img/${name}-640.webp`] ?? full, width, height };
};

/** Photos whose main object sits away from the middle and would be cut by a narrow or low frame. */
export const focus: Partial<Record<PhotoName, string>> = {
  carpenter: "100% 50%",
  "thornbury-street": "50% 18%",
  "carlton-hall": "50% 62%",
  "kew-bath": "50% 12%",
};
