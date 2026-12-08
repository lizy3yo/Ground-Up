"use client";

import { useActionState } from "react";
import { subscribe } from "@/lib/actions/newsletter";

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, null);
  const error = state && !state.ok;

  return (
    <form action={action} noValidate className="w-full max-w-lg">
      <label htmlFor="newsletter-email" className="text-sm font-semibold">
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state?.email}
          key={state?.email} // keep what they typed after a server error
          aria-invalid={error || undefined}
          aria-describedby="newsletter-message"
          placeholder="name@example.com"
          className="h-13 min-w-0 flex-1 rounded-full bg-night-ink/10 px-5 text-base text-night-ink ring-1 ring-night-ink/30 placeholder:text-night-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night-ink aria-invalid:ring-2 aria-invalid:ring-pop"
        />
        <button
          type="submit"
          disabled={pending}
          className="h-13 min-w-36 rounded-full bg-pop px-6 font-semibold text-on-pop transition-transform duration-150 active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night-ink disabled:cursor-wait"
        >
          {pending ? "Joining…" : "Join the list"}
        </button>
      </div>
      <p id="newsletter-message" role={error ? "alert" : "status"} className="mt-3 min-h-6 text-sm">
        {state?.message ?? "One email per new drink. Unsubscribe any time."}
      </p>
    </form>
  );
}
