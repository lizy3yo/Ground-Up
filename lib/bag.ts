"use client";

import { useSyncExternalStore } from "react";
import type { Options } from "./pricing";

// The bag stores only what the shopper chose (slug, options, qty).
// Names and prices are always read from lib/drinks.ts, their single owner.
export type BagLine = { id: string; slug: string; options: Options; qty: number };

const KEY = "ground-up:bag";
const EMPTY: BagLine[] = [];
const listeners = new Set<() => void>();
let cache: BagLine[] | null = null;

function read(): BagLine[] {
  if (cache) return cache;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? (parsed as BagLine[]) : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(lines: BagLine[]) {
  cache = lines;
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    // Private mode or full storage: the bag still works for this visit.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    notify();
  };
  window.addEventListener("storage", onStorage); // keeps other tabs in sync
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

export const useBag = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function addToBag(slug: string, options: Options) {
  const id = `${slug}|${options.size}|${options.milk}|${options.sweet}`;
  const lines = read();
  const existing = lines.find((line) => line.id === id);
  write(
    existing
      ? lines.map((line) => (line.id === id ? { ...line, qty: Math.min(line.qty + 1, 20) } : line))
      : [...lines, { id, slug, options, qty: 1 }],
  );
}

export const setQty = (id: string, qty: number) =>
  write(qty < 1 ? read().filter((l) => l.id !== id) : read().map((l) => (l.id === id ? { ...l, qty: Math.min(qty, 20) } : l)));
