// Responsive image helper. Variants are generated next to the originals (see public/img).
const V: Record<string, [string, number][]> = {
  '/hero.webp': [['/hero-1000.webp', 1000], ['/hero.webp', 2000]],
  '/img/cruises.webp': [['/img/cruises-640.webp', 640], ['/img/cruises.webp', 1210]],
  '/img/theme-park.webp': [['/img/theme-park-640.webp', 640], ['/img/theme-park.webp', 1210]],
  '/img/all-inclusive.webp': [['/img/all-inclusive-640.webp', 640], ['/img/all-inclusive.webp', 1210]],
  '/img/group-trips.webp': [['/img/group-trips-640.webp', 640], ['/img/group-trips.webp', 1210]],
  '/img/gallery-cruise-ship.webp': [['/img/gallery-cruise-ship-700.webp', 700], ['/img/gallery-cruise-ship.webp', 1400]],
  '/img/gallery-open-sea.webp': [['/img/gallery-open-sea-700.webp', 700], ['/img/gallery-open-sea.webp', 1400]],
  '/img/gallery-mountains.webp': [['/img/gallery-mountains-700.webp', 700], ['/img/gallery-mountains.webp', 1400]],
  '/img/gallery-port.webp': [['/img/gallery-port-700.webp', 700], ['/img/gallery-port.webp', 1400]],
  '/img/gallery-swimming.webp': [['/img/gallery-swimming-525.webp', 525], ['/img/gallery-swimming.webp', 1050]],
  '/img/gallery-coast.webp': [['/img/gallery-coast-525.webp', 525], ['/img/gallery-coast.webp', 1050]],
  '/img/about-jaz.webp': [['/img/about-jaz-640.webp', 640], ['/img/about-jaz.webp', 1200]],
};
/** srcset string for an image path, or undefined if there is no smaller variant. */
export const srcset = (path: string): string | undefined => V[path]?.map(([u, w]) => `${u} ${w}w`).join(', ');
