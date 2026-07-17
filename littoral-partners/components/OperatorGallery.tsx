/**
 * Operator gallery — a photo mosaic reinforcing the caliber of the
 * candidate pool. Sits between the value section and the apply area so a
 * visitor sees who's in the room right before they apply.
 *
 * Bento layout (desktop): two tall portrait tiles on the outside
 * (divers, night-ops silhouette) flanking a center column that stacks
 * two wide landscape tiles (submarine, Blue Angels). Landscape photos
 * live in landscape tiles, so nothing wide gets cropped or shrunk. The
 * container's 9:4 aspect + 3×2 grid make the side cells resolve to ~3:4
 * portrait and the center cells to ~3:2 landscape automatically. On
 * mobile it collapses to a single column with per-tile aspect ratios.
 */

import Image from 'next/image';

// `wrap` carries each tile's mobile aspect ratio plus its desktop grid
// placement. Full literal class strings so Tailwind keeps them in build.
const TILES: { src: string; alt: string; wrap: string }[] = [
  {
    src: '/op-divers.png',
    alt: 'Combat divers surfacing with the U.S. flag',
    wrap: 'aspect-[4/3] md:aspect-auto md:col-start-1 md:row-span-2',
  },
  {
    src: '/op-submarine.webp',
    alt: 'U.S. Navy fast-attack submarine on the surface',
    wrap: 'aspect-[3/2] md:aspect-auto md:col-start-2 md:row-start-1',
  },
  {
    src: '/op-blue-angels.webp',
    alt: 'U.S. Navy Blue Angels flying in tight formation',
    wrap: 'aspect-[3/2] md:aspect-auto md:col-start-2 md:row-start-2',
  },
  {
    src: '/op-aurora.png',
    alt: 'Operator silhouetted on a coastal night watch',
    wrap: 'aspect-square md:aspect-auto md:col-start-3 md:row-span-2',
  },
];

export default function OperatorGallery() {
  return (
    <section id="the-room" className="section-rule px-6 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1040px]">
        <div className="scroll-pop mx-auto max-w-[680px] text-center">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.28em] text-gold/80">
            The caliber of the room
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-[1px] text-bone sm:text-5xl">
            Proven in every environment
          </h2>
          <p className="mx-auto mt-5 font-serif text-base leading-[1.75] text-mute sm:text-lg">
            The nation&apos;s elite military service members bring a standard of
            leadership, judgment, and execution under pressure that few
            environments ever produce — and that every company needs. Companies
            meet that standard the only way that counts: in person, vetted, one
            balanced room at a time.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:aspect-[9/4] md:grid-cols-3 md:grid-rows-2">
          {TILES.map((tile, i) => (
            <figure
              key={tile.src}
              className={`scroll-pop group relative overflow-hidden rounded-2xl border border-white/10 bg-slate/40 ${tile.wrap}`}
              style={{ ['--pop-delay' as string]: `${i * 80}ms` }}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
