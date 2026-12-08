"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error); // hook an error tracker (Sentry, etc.) in here
  }, [error]);

  return (
    <main className="grid min-h-svh place-items-center bg-theme px-6 text-center text-theme-ink">
      <div className="grid justify-items-center gap-5">
        <h1 className="font-display text-7xl">Something went wrong</h1>
        <p className="max-w-[36ch] text-lg">The page didn&apos;t load properly. Try again, and if it keeps happening, come back in a few minutes.</p>
        <button
          type="button"
          onClick={retry}
          className="rounded-full bg-pop px-6 py-3 font-semibold text-on-pop focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-ink"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
