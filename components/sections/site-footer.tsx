import { drinkHash, drinks } from "@/lib/drinks";
import { site } from "@/lib/site";
import { NewsletterForm } from "./newsletter-form";

export function SiteFooter() {
  return (
    <footer id="newsletter" className="overflow-hidden bg-night pt-20 text-night-ink md:pt-28">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="max-w-[14ch] font-display text-[clamp(3rem,7vw,6.5rem)]">The first pour goes to the list.</h2>
          <p className="mt-5 max-w-[44ch] text-pretty text-lg leading-relaxed text-night-subtle">
            A new drink joins the board every season. Subscribers hear about it first.
          </p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm lg:justify-self-end">
          <nav aria-labelledby="footer-explore">
            <h3 id="footer-explore" className="font-semibold">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-night-subtle">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-night-ink hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-drinks">
            <h3 id="footer-drinks" className="font-semibold">
              On the board
            </h3>
            <ul className="mt-4 space-y-3 text-night-subtle">
              {drinks.map((d) => (
                <li key={d.slug}>
                  <a href={drinkHash(d.slug)} className="hover:text-night-ink hover:underline">
                    {d.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <p aria-hidden className="mt-20 select-none whitespace-nowrap text-center font-display text-[16vw] leading-[0.78] text-theme">
        {site.name}
      </p>
    </footer>
  );
}
