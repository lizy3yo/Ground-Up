import Link from "next/link";
import { Cup } from "@/components/art/cup";
import { drinks } from "@/lib/drinks";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-theme px-6 text-center text-theme-ink">
      <div className="grid justify-items-center gap-5">
        <Cup drink={drinks[0]} decorative className="h-56 w-auto -rotate-12 drop-shadow-2xl" />
        <h1 className="font-display text-6xl">Nothing poured here</h1>
        <p className="max-w-[36ch] text-lg">This page doesn&apos;t exist. The six drinks on the board still do.</p>
        <Link
          href="/"
          className="rounded-full bg-pop px-6 py-3 font-semibold text-on-pop focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-ink"
        >
          Back to the board
        </Link>
      </div>
    </main>
  );
}
