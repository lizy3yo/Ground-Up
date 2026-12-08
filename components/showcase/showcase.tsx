"use client";

import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight";
import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { Cup } from "@/components/art/cup";
import { Ingredient } from "@/components/art/ingredient";
import { drinkHash, type Drink } from "@/lib/drinks";
import { formatPrice } from "@/lib/pricing";
import { CustomizePanel } from "./customize-panel";

// The URL hash owns "which drink is showing" (#drink-uji-fog), so every
// state is shareable and the menu cards can link straight to a drink.
const HASH_EVENT = "showcase:hash";
const subscribeHash = (notify: () => void) => {
  window.addEventListener("hashchange", notify);
  window.addEventListener(HASH_EVENT, notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener(HASH_EVENT, notify);
  };
};

type SlideState = "before" | "active" | "after";

export function Showcase({ drinks }: { drinks: Drink[] }) {
  const count = drinks.length;
  const hash = useSyncExternalStore(subscribeHash, () => location.hash, () => "");
  const index = Math.max(0, drinks.findIndex((d) => drinkHash(d.slug) === hash));
  const drink = drinks[index];

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; width: number } | null>(null);

  // Forward = slides to the right of the active one, wrapping around, so 6 → 1 still moves forward.
  const stateOf = (i: number): SlideState => {
    const offset = (i - index + count) % count;
    if (offset === 0) return "active";
    return offset <= count / 2 ? "after" : "before";
  };

  const go = (i: number) => {
    const next = drinks[(i + count) % count];
    history.replaceState(history.state, "", drinkHash(next.slug));
    window.dispatchEvent(new Event(HASH_EVENT));
  };

  // Recolour the whole page: write the theme on <html>; elements fade their own colours in CSS.
  // Layout effect, so the new theme lands in the same frame as the slide change (one restyle, not two).
  useLayoutEffect(() => {
    const { bg, bg2, ink, pop, onPop } = drink.theme;
    const style = document.documentElement.style;
    Object.entries({ "--bg": bg, "--bg-2": bg2, "--ink": ink, "--pop": pop, "--on-pop": onPop }).forEach(([k, v]) =>
      style.setProperty(k, v),
    );
  }, [drink]);

  // A menu card link (#drink-…) brings the showcase into view.
  useEffect(() => {
    const onHashChange = () => {
      if (!drinks.some((d) => drinkHash(d.slug) === location.hash)) return;
      const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      sectionRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [drinks]);

  // Pointer parallax for the ingredients: CSS variables in one rAF, never React state.
  useEffect(() => {
    const section = sectionRef.current;
    const layer = layerRef.current;
    if (!section || !layer || matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        layer.style.setProperty("--px", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
        layer.style.setProperty("--py", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
      });
    };
    section.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
    };
  }, []);

  const setDrag = (dx: number) => {
    const stage = stageRef.current!;
    stage.style.setProperty("--drag", String(dx));
    stage.style.setProperty("--drag-n", (dx / (drag.current?.width ?? 1)).toFixed(3));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, width: e.currentTarget.offsetWidth };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.dragging = "";
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current) setDrag(e.clientX - drag.current.x);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const threshold = Math.min(120, drag.current.width * 0.15);
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
    setDrag(0);
    if (Math.abs(dx) > threshold) go(index + (dx < 0 ? 1 : -1));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement) return; // radio groups use arrows themselves
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  return (
    <section
      ref={sectionRef}
      id="drinks"
      aria-roledescription="carousel"
      aria-label="Our drinks"
      onKeyDown={onKeyDown}
      className="relative isolate overflow-hidden bg-theme text-theme-ink"
    >
      <h1 className="sr-only">Ground Up: cold drinks built from one ingredient up</h1>
      <p className="sr-only" aria-live="polite">
        {`${drink.name}, ${index + 1} of ${count}`}
      </p>

      {/* Giant word, behind everything */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[calc(5.5rem+min(26svh,15rem))] grid lg:top-1/2">
        {drinks.map((d, i) => (
          <span key={d.slug} className="col-start-1 row-start-1 -translate-y-1/2 justify-self-center">
            <span
              data-state={stateOf(i)}
              className="word block whitespace-nowrap font-display text-theme-2"
              style={{ fontSize: `clamp(5rem, ${150 / d.word.length}vw, 24rem)` }}
            >
              {d.word}
            </span>
          </span>
        ))}
      </div>

      {/* Floating ingredients */}
      <div ref={layerRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-svh">
        {drinks.map((d, i) => (
          <div key={d.slug} data-state={stateOf(i)} className="particles absolute inset-0">
            {d.particles.map((p, j) => (
              <span
                key={j}
                className="particle absolute block -translate-1/2 max-sm:[&:nth-child(n+6)]:hidden"
                style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.size}vmin`, "--i": j } as React.CSSProperties}
              >
                <span className="parallax block" style={{ "--depth": p.depth } as React.CSSProperties}>
                  <span
                    className="block animate-float"
                    style={{ "--float-dur": `${5 + (j % 4)}s`, animationDelay: `${-j * 0.8}s` } as React.CSSProperties}
                  >
                    <Ingredient kind={p.kind} className="block w-full drop-shadow-lg" />
                  </span>
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="relative mx-auto grid min-h-svh max-w-[90rem] grid-cols-1 content-start gap-6 px-5 pb-12 pt-22 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)] lg:content-center lg:items-center lg:gap-10 lg:pb-32 lg:pt-28">
        {/* Product stage: drag or swipe */}
        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative h-[min(52svh,30rem)] cursor-grab touch-pan-y select-none active:cursor-grabbing lg:order-2 lg:h-[min(72svh,46rem)]"
        >
          {drinks.map((d, i) => (
            <div key={d.slug} data-state={stateOf(i)} className="slide absolute inset-0 grid place-items-center">
              <Cup drink={d} decorative={i !== index} className="h-full w-auto drop-shadow-2xl" />
            </div>
          ))}
        </div>

        {/* Controls: buttons are the primary input (WCAG 2.5.7); drag is extra */}
        <div className="flex flex-col items-center gap-3 lg:absolute lg:inset-x-0 lg:bottom-8 lg:order-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous drink"
              className="hidden size-11 place-items-center rounded-full ring-1 ring-theme-ink/40 transition-[color,background-color,box-shadow] hover:bg-theme-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-ink sm:grid"
            >
              <CaretLeftIcon className="size-5" weight="bold" />
            </button>
            <ul className="flex gap-1.5 sm:gap-2">
              {drinks.map((d, i) => (
                <li key={d.slug}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={d.name}
                    aria-pressed={i === index}
                    className="grid size-10 place-items-center overflow-hidden rounded-full bg-theme-ink/10 ring-theme-ink transition-[background-color,box-shadow,transform] duration-200 hover:bg-theme-ink/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-ink aria-pressed:scale-110 aria-pressed:ring-2 sm:size-12"
                  >
                    <Cup drink={d} decorative className="h-[85%] w-auto translate-y-[6%]" />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next drink"
              className="hidden size-11 place-items-center rounded-full ring-1 ring-theme-ink/40 transition-[color,background-color,box-shadow] hover:bg-theme-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-ink sm:grid"
            >
              <CaretRightIcon className="size-5" weight="bold" />
            </button>
          </div>
          <p className="text-sm font-medium tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            <span className="hidden lg:inline"> · Drag the cup or use the arrow keys</span>
          </p>
        </div>

        {/* Drink details: re-keyed so each change replays the entrance */}
        <div key={drink.slug} className="max-w-md lg:order-1">
          <p className="animate-rise text-sm font-semibold">{drink.kind}</p>
          <h2 className="animate-rise mt-2 font-serif text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.95] [animation-delay:60ms]">
            {drink.name}
          </h2>
          <p className="animate-rise mt-3 font-display text-[clamp(1.6rem,2.5vw,2.4rem)] [animation-delay:120ms]">
            {drink.tagline}
          </p>
          <p className="animate-rise mt-4 max-w-[42ch] text-pretty leading-relaxed [animation-delay:180ms]">{drink.description}</p>
          <ul aria-label="What's inside" className="animate-rise mt-5 flex flex-wrap gap-2 [animation-delay:240ms]">
            {drink.notes.map((note) => (
              <li key={note} className="rounded-full px-3 py-1 text-sm ring-1 ring-theme-ink/40">
                {note}
              </li>
            ))}
          </ul>
          <p className="animate-rise mt-6 flex items-baseline gap-2 [animation-delay:300ms]">
            <span className="text-sm font-medium">From</span>
            <span className="font-display text-5xl tabular-nums">{formatPrice(drink.price)}</span>
          </p>
        </div>

        <div className="lg:order-3 lg:justify-self-end">
          <CustomizePanel drink={drink} />
        </div>
      </div>
    </section>
  );
}
