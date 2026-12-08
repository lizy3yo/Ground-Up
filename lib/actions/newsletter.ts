"use server";

import { z } from "zod";

export type SubscribeState = { ok: boolean; message: string; email?: string } | null;

const schema = z.object({ email: z.email().max(254) });

// Public endpoint: validate everything, never log the address (privacy-compliance).
export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  const email = String(formData.get("email") ?? "").trim();
  const parsed = schema.safeParse({ email });
  if (!parsed.success) return { ok: false, message: "Enter a valid email address, like name@example.com.", email };

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) {
    console.warn("[newsletter] NEWSLETTER_WEBHOOK_URL is not set; signup was validated but not stored.");
  } else {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: parsed.data.email }),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) throw new Error(`Newsletter provider answered ${res.status}`);
    } catch (error) {
      console.error("[newsletter] signup failed", error instanceof Error ? error.message : error);
      return { ok: false, message: "We couldn't sign you up just now. Please try again in a minute.", email };
    }
  }

  return { ok: true, message: "You're on the list. We'll write when the next drink lands." };
}
