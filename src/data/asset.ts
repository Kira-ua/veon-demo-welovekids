// Public files (public/img) resolved against the configured base, so the demo works in a GitHub Pages subfolder.
const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
export const asset = (path: string): string => base + path.replace(/^\/+/, "");
/** srcset with every URL resolved against the base: "img/a.webp 320w, img/b.webp 462w". */
export const srcset = (value: string): string =>
  value.split(",").map((part) => { const [url, w] = part.trim().split(/\s+/); return `${asset(url ?? "")} ${w ?? ""}`.trim(); }).join(", ");
