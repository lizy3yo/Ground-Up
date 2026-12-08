"use client";

import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { useEffect, useRef, useState } from "react";
import { addToBag } from "@/lib/bag";
import type { Drink } from "@/lib/drinks";
import { defaultOptions, formatPrice, milks, sizes, sweetness, unitPrice, type Options } from "@/lib/pricing";

export function CustomizePanel({ drink }: { drink: Drink }) {
  const [options, setOptions] = useState<Options>(defaultOptions);
  const [added, setAdded] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const set = <K extends keyof Options>(key: K) => (value: Options[K]) => setOptions((o) => ({ ...o, [key]: value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToBag(drink.slug, options);
    setAdded(drink.name);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(null), 1800);
  };

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby="customize-title"
      className="w-full rounded-[1.75rem] bg-theme-ink/8 p-5 ring-1 ring-theme-ink/20 backdrop-blur-md sm:p-6 lg:max-w-[22rem]"
    >
      <h3 id="customize-title" className="font-display text-3xl">
        Build your cup
      </h3>
      <div className="mt-4 space-y-4">
        <Choice legend="Size" name="size" items={sizes} value={options.size} onChange={set("size")} />
        <Choice legend="Milk" name="milk" items={milks} value={options.milk} onChange={set("milk")} />
        <Choice legend="Sweetness" name="sweet" items={sweetness} value={options.sweet} onChange={set("sweet")} />
      </div>
      <button
        type="submit"
        className="mt-6 flex h-13 w-full items-center justify-between gap-4 rounded-full bg-pop px-6 font-semibold text-on-pop [transition:transform_150ms,background-color_.9s_var(--ease-out-expo),color_.9s_var(--ease-out-expo)] active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-ink"
      >
        <span className="flex items-center gap-2">
          {added === drink.name && <CheckIcon className="size-5" weight="bold" />}
          {added === drink.name ? "In your bag" : "Add to bag"}
        </span>
        <span className="tabular-nums">{formatPrice(unitPrice(drink.price, options))}</span>
      </button>
      <p role="status" className="sr-only">
        {added ? `${added} added to your bag` : ""}
      </p>
    </form>
  );
}

type Item<T extends string> = { readonly id: T; readonly label: string; readonly detail?: string };

function Choice<T extends string>(props: {
  legend: string;
  name: string;
  items: readonly Item<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">{props.legend}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {props.items.map((item) => (
          <label key={item.id} className="cursor-pointer">
            <input
              type="radio"
              name={props.name}
              value={item.id}
              checked={props.value === item.id}
              onChange={() => props.onChange(item.id)}
              className="peer sr-only"
            />
            <span className="flex h-9 items-center gap-1 rounded-full px-3.5 text-sm ring-1 ring-theme-ink/35 transition-[color,background-color,box-shadow] duration-150 hover:ring-theme-ink peer-checked:bg-theme-ink peer-checked:text-theme peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-theme-ink">
              {item.label}
              {item.detail && <span className="text-xs">{item.detail}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
