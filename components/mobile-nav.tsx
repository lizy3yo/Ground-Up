"use client";

import { ListIcon } from "@phosphor-icons/react/dist/csr/List";
import { site } from "@/lib/site";

// Native popover: Esc, light dismiss and focus return come free.
export function MobileNav() {
  const hide = () => document.getElementById("mobile-nav")?.hidePopover();
  return (
    <>
      <button
        type="button"
        popoverTarget="mobile-nav"
        aria-label="Open menu"
        className="grid size-10 place-items-center rounded-full hover:bg-theme-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-ink md:hidden"
      >
        <ListIcon className="size-5" weight="bold" />
      </button>
      <nav
        id="mobile-nav"
        popover="auto"
        aria-label="Main"
        className="inset-x-3 top-20 m-0 w-auto rounded-[1.75rem] bg-theme p-3 text-theme-ink shadow-2xl ring-1 ring-theme-ink/15 md:hidden"
      >
        <ul className="grid">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={hide} className="block rounded-2xl px-4 py-3 font-display text-3xl hover:bg-theme-ink/10 focus-visible:outline-2 focus-visible:outline-theme-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
