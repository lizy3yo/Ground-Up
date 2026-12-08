import Link from "next/link";
import { Bag } from "@/components/bag/bag";
import { site } from "@/lib/site";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-14 max-w-[90rem] items-center justify-between gap-4 rounded-full bg-theme pl-5 pr-2 text-theme-ink ring-1 ring-theme-ink/15">
        <Link href="/" className="font-display text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-ink">
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8 text-sm font-semibold">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <Bag />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
