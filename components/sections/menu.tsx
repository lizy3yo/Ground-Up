import { Cup } from "@/components/art/cup";
import { drinkHash, type Drink } from "@/lib/drinks";
import { formatPrice } from "@/lib/pricing";

export function Menu({ drinks }: { drinks: Drink[] }) {
  return (
    <section id="lineup" aria-labelledby="lineup-title" className="bg-canvas py-20 text-canvas-ink md:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-[1fr_minmax(0,28rem)] md:items-end">
          <h2 id="lineup-title" className="font-display text-[clamp(3.5rem,11vw,9rem)]">
            The lineup
          </h2>
          <p className="max-w-[42ch] text-pretty text-lg leading-relaxed text-canvas-subtle md:pb-4">
            Six drinks on the board, all made to order. Three sizes, your milk, your sweetness. Prices start at a small.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {drinks.map((d) => (
            <li key={d.slug}>
              <article
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6"
                style={{ background: d.theme.bg, color: d.theme.ink }}
              >
                <div className="relative grid h-72 place-items-center">
                  <span
                    aria-hidden
                    className="absolute whitespace-nowrap font-display opacity-15"
                    style={{ fontSize: `min(7rem, ${30 / d.word.length}rem)` }}
                  >
                    {d.word}
                  </span>
                  <Cup
                    drink={d}
                    decorative
                    className="relative h-full w-auto drop-shadow-xl transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-sm font-semibold">{d.kind}</p>
                <div className="mt-1 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-3xl leading-tight">{d.name}</h3>
                  <p className="font-display text-3xl tabular-nums">{formatPrice(d.price)}</p>
                </div>
                <p className="mt-3 flex-1 text-pretty leading-relaxed">{d.description}</p>
                <a
                  href={drinkHash(d.slug)}
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-full font-semibold transition-transform duration-150 after:absolute after:inset-0 active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ background: d.theme.ink, color: d.theme.bg, outlineColor: d.theme.ink }}
                >
                  Pour this one
                  <span className="sr-only">: {d.name}</span>
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
