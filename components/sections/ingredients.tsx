import { Ingredient } from "@/components/art/ingredient";
import type { Drink } from "@/lib/drinks";

// One tile per drink's hero ingredient, read from lib/drinks.ts: three short, then three tall.
export function Ingredients({ drinks }: { drinks: Drink[] }) {
  return (
    <section id="sourcing" aria-labelledby="sourcing-title" className="bg-night py-20 text-night-ink md:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <h2 id="sourcing-title" className="max-w-[16ch] font-display text-[clamp(3.25rem,8vw,7rem)]">
          Start with the fruit. Or the leaf. Or the bean.
        </h2>
        <p className="mt-6 max-w-[48ch] text-pretty text-lg leading-relaxed text-night-subtle">
          Every drink is built around one ingredient, and we don&apos;t swap it for a syrup or a powder. When it isn&apos;t good, the drink comes off the board.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {drinks.map(({ slug, hero, theme }, i) => {
            const tall = i >= 3;
            return (
              <li
                key={slug}
                className={`relative flex overflow-hidden rounded-[2rem] p-6 ${tall ? "min-h-96 flex-col justify-end" : "min-h-48 items-end"}`}
                style={{ background: theme.bg, color: theme.ink }}
              >
                <Ingredient kind={hero.kind} className={`absolute drop-shadow-xl ${tall ? "-right-6 -top-6 w-64 rotate-12" : "-right-4 -top-4 w-36 -rotate-12"}`} />
                {tall && <Ingredient kind={hero.kind} className="absolute left-8 top-28 w-24 -rotate-12 opacity-90 drop-shadow-lg" />}
                <div className={`relative ${tall ? "max-w-[30ch]" : "max-w-[24ch]"}`}>
                  <h3 className="font-display text-4xl">{hero.name}</h3>
                  <p className="mt-2 leading-relaxed">{hero.story}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
