"use client";

import { HandbagSimpleIcon } from "@phosphor-icons/react/dist/csr/HandbagSimple";
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus";
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { useRef } from "react";
import { Cup } from "@/components/art/cup";
import { setQty, useBag } from "@/lib/bag";
import { drinks } from "@/lib/drinks";
import { describeOptions, formatPrice, unitPrice } from "@/lib/pricing";

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

export function Bag() {
  const dialog = useRef<HTMLDialogElement>(null);
  const lines = useBag()
    .map((line) => ({ ...line, drink: drinks.find((d) => d.slug === line.slug)! }))
    .filter((line) => line.drink); // drop lines for drinks that left the menu
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + unitPrice(l.drink.price, l.options) * l.qty, 0);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
        className={`flex h-10 items-center gap-2 rounded-full px-3 font-semibold transition-colors hover:bg-theme-ink/10 ${ring}`}
      >
        <HandbagSimpleIcon className="size-5" weight="bold" />
        <span className="hidden sm:inline">Bag</span>
        <span className="grid h-6 min-w-6 place-items-center rounded-full bg-pop px-1.5 text-xs tabular-nums text-on-pop">{count}</span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="bag-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-md bg-canvas p-0 text-canvas-ink backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-canvas-ink/10 px-6 py-5">
            <h2 id="bag-title" className="font-display text-3xl">
              Your bag
            </h2>
            <button type="button" onClick={close} aria-label="Close bag" className={`grid size-10 place-items-center rounded-full hover:bg-canvas-ink/5 ${ring}`}>
              <XIcon className="size-5" weight="bold" />
            </button>
          </div>

          {lines.length === 0 ? (
            <div className="grid flex-1 place-content-center gap-3 px-6 text-center">
              <p className="font-serif text-3xl">Your bag is empty.</p>
              <p className="text-canvas-subtle">Pick a drink, build your cup, and it lands here.</p>
              <a href="#drinks" onClick={close} className={`mx-auto mt-2 rounded-full bg-canvas-ink px-6 py-3 font-semibold text-canvas ${ring}`}>
                Browse drinks
              </a>
            </div>
          ) : (
            <ul className="flex-1 divide-y divide-canvas-ink/10 overflow-y-auto px-6">
              {lines.map(({ id, drink, options, qty }) => (
                <li key={id} className="flex gap-4 py-5">
                  <div className="grid size-16 shrink-0 place-items-center rounded-2xl" style={{ background: drink.theme.bg }}>
                    <Cup drink={drink} decorative className="h-14 w-auto" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-serif text-xl">{drink.name}</p>
                      <p className="font-semibold tabular-nums">{formatPrice(unitPrice(drink.price, options) * qty)}</p>
                    </div>
                    <p className="text-sm text-canvas-subtle">{describeOptions(options)}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <button type="button" onClick={() => setQty(id, qty - 1)} aria-label={`One less ${drink.name}`} className={`grid size-8 place-items-center rounded-full ring-1 ring-canvas-ink/20 hover:bg-canvas-ink/5 ${ring}`}>
                        <MinusIcon className="size-4" weight="bold" />
                      </button>
                      <span className="w-6 text-center tabular-nums" aria-label={`Quantity ${qty}`}>
                        {qty}
                      </span>
                      <button type="button" onClick={() => setQty(id, qty + 1)} aria-label={`One more ${drink.name}`} className={`grid size-8 place-items-center rounded-full ring-1 ring-canvas-ink/20 hover:bg-canvas-ink/5 ${ring}`}>
                        <PlusIcon className="size-4" weight="bold" />
                      </button>
                      <button type="button" onClick={() => setQty(id, 0)} aria-label={`Remove ${drink.name} from bag`} className={`ml-auto grid size-8 place-items-center rounded-full text-canvas-subtle hover:bg-canvas-ink/5 ${ring}`}>
                        <TrashIcon className="size-4" weight="bold" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="border-t border-canvas-ink/10 px-6 py-5">
            <p className="flex justify-between text-lg font-semibold">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </p>
            <button type="button" disabled aria-describedby="checkout-note" className="mt-4 h-12 w-full rounded-full bg-canvas-ink font-semibold text-canvas disabled:cursor-not-allowed disabled:opacity-60">
              Checkout
            </button>
            <p id="checkout-note" className="mt-2 text-center text-sm text-canvas-subtle">
              Online payment isn&apos;t set up on this site yet.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
