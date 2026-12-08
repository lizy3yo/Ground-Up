// Single source of truth for every drink: copy, price, theme, cup art, floating
// ingredients and the sourcing story. Components read from here; nothing about a
// drink is hard-coded elsewhere.

export type IngredientKind =
  | "leaf"
  | "bean"
  | "caramel"
  | "ice"
  | "strawberry"
  | "mango"
  | "passion"
  | "blueberry"
  | "lavender"
  | "chocolate"
  | "drop";

export type Theme = {
  /** Page background while this drink is active. */
  bg: string;
  /** Giant background word (decorative, a step off `bg`). */
  bg2: string;
  /** Text on `bg`: must reach 4.5:1 (tested). */
  ink: string;
  /** The one accent: primary CTA and active states. */
  pop: string;
  /** Text on `pop`: must reach 4.5:1 (tested). */
  onPop: string;
};

export type CupArt = {
  liquid: [top: string, bottom: string];
  swirl: string;
  cream: string | null;
  topping: "powder" | "drizzle" | "berries" | "fruit" | "chocolate";
  toppingColor: string;
  straw: string;
};

export type Particle = {
  kind: IngredientKind;
  /** Position in % of the hero. */
  x: number;
  y: number;
  /** Size in vmin. */
  size: number;
  rotate: number;
  /** 0–1: how far it moves with the pointer and how close it feels. */
  depth: number;
};

export type Drink = {
  slug: string;
  name: string;
  kind: string;
  /** Giant word behind the cup. */
  word: string;
  tagline: string;
  description: string;
  notes: string[];
  /** Price of a small, in cents. */
  price: number;
  /** The one ingredient the drink is built around (Sourcing section). */
  hero: { kind: IngredientKind; name: string; story: string };
  theme: Theme;
  cup: CupArt;
  particles: Particle[];
};

export const drinks: Drink[] = [
  {
    slug: "uji-fog",
    name: "Uji Fog",
    kind: "Matcha, oat milk, cold cream",
    word: "Uji",
    tagline: "Grassy, creamy, calm.",
    description:
      "First-harvest matcha whisked by hand, poured over oat milk and capped with unsweetened cold cream. Quiet on purpose.",
    notes: ["First-harvest matcha", "Oat milk", "Cold cream cap"],
    price: 625,
    hero: { kind: "leaf", name: "Matcha", story: "Shade-grown for three weeks, stone-milled in small batches, whisked the moment you order." },
    theme: { bg: "#4f6e2b", bg2: "#678a3c", ink: "#fbfdf2", pop: "#d6f26a", onPop: "#1c2809" },
    cup: {
      liquid: ["#c4de86", "#86ad4c"],
      swirl: "#f3f8e4",
      cream: "#f6f8ec",
      topping: "powder",
      toppingColor: "#7da140",
      straw: "#1f4a2a",
    },
    particles: [
      { kind: "leaf", x: 31, y: 16, size: 9, rotate: -30, depth: 0.6 },
      { kind: "leaf", x: 71, y: 12, size: 7, rotate: 40, depth: 0.35 },
      { kind: "ice", x: 74, y: 36, size: 8, rotate: 12, depth: 0.8 },
      { kind: "leaf", x: 22, y: 82, size: 14, rotate: 160, depth: 1 },
      { kind: "ice", x: 37, y: 66, size: 6, rotate: -18, depth: 0.5 },
      { kind: "drop", x: 63, y: 74, size: 7, rotate: 20, depth: 0.7 },
      { kind: "leaf", x: 80, y: 78, size: 10, rotate: 210, depth: 0.9 },
    ],
  },
  {
    slug: "salt-and-burn",
    name: "Salt & Burn",
    kind: "Espresso, burnt sugar, sea salt",
    word: "Burn",
    tagline: "Bitter first, then sweet.",
    description:
      "Two shots of espresso shaken hard with sugar we take past caramel, a pinch of flaky salt and whole milk over ice.",
    notes: ["Double espresso", "Burnt sugar", "Flaky sea salt"],
    price: 650,
    hero: { kind: "bean", name: "Coffee", story: "A washed single origin, roasted a little darker than usual so it stands up to the sugar." },
    theme: { bg: "#6f4024", bg2: "#8a5732", ink: "#fff3e3", pop: "#f2b65a", onPop: "#3a1e0b" },
    cup: {
      liquid: ["#d9a066", "#8a5328"],
      swirl: "#fbe6c8",
      cream: "#fff4e2",
      topping: "drizzle",
      toppingColor: "#d4862c",
      straw: "#2b1a12",
    },
    particles: [
      { kind: "bean", x: 30, y: 15, size: 7, rotate: -20, depth: 0.5 },
      { kind: "caramel", x: 72, y: 16, size: 8, rotate: 18, depth: 0.7 },
      { kind: "ice", x: 77, y: 42, size: 7, rotate: -10, depth: 0.6 },
      { kind: "bean", x: 38, y: 87, size: 12, rotate: 40, depth: 1 },
      { kind: "caramel", x: 36, y: 64, size: 6, rotate: -12, depth: 0.4 },
      { kind: "bean", x: 66, y: 80, size: 9, rotate: 120, depth: 0.85 },
      { kind: "drop", x: 81, y: 70, size: 6, rotate: -25, depth: 0.5 },
    ],
  },
  {
    slug: "field-milk",
    name: "Field Milk",
    kind: "Strawberries, whole milk, vanilla",
    word: "Field",
    tagline: "Picked this week.",
    description:
      "A big handful of fresh strawberries blended with cold whole milk and a little vanilla. That's the whole recipe.",
    notes: ["Fresh strawberries", "Whole milk", "Vanilla bean"],
    price: 675,
    hero: { kind: "strawberry", name: "Strawberries", story: "Bought ripe, hulled every morning, blended whole. Out of season, the drink goes off the board." },
    theme: { bg: "#f2a3bc", bg2: "#f8c3d3", ink: "#47091f", pop: "#b5103f", onPop: "#ffffff" },
    cup: {
      liquid: ["#f7b3c6", "#e45d80"],
      swirl: "#fff1f5",
      cream: "#fff6f8",
      topping: "drizzle",
      toppingColor: "#d0183f",
      straw: "#b5103f",
    },
    particles: [
      { kind: "strawberry", x: 30, y: 14, size: 8, rotate: -24, depth: 0.6 },
      { kind: "strawberry", x: 72, y: 18, size: 7, rotate: 28, depth: 0.45 },
      { kind: "drop", x: 76, y: 44, size: 6, rotate: 10, depth: 0.5 },
      { kind: "strawberry", x: 38, y: 87, size: 13, rotate: 14, depth: 1 },
      { kind: "leaf", x: 38, y: 68, size: 6, rotate: 70, depth: 0.4 },
      { kind: "strawberry", x: 66, y: 82, size: 9, rotate: -40, depth: 0.85 },
      { kind: "strawberry", x: 82, y: 74, size: 7, rotate: 50, depth: 0.7 },
    ],
  },
  {
    slug: "sun-shandy",
    name: "Sun Shandy",
    kind: "Mango, passion fruit, green tea",
    word: "Sun",
    tagline: "Tart first, then sunshine.",
    description:
      "Ripe mango and passion fruit shaken with cold-brewed green tea and plenty of ice. Bright, sharp and dairy-free.",
    notes: ["Ripe mango", "Passion fruit", "Cold-brew green tea"],
    price: 595,
    hero: { kind: "mango", name: "Mango", story: "Cut the same morning, only when it gives a little under your thumb. Passion fruit brings the sharp edge." },
    theme: { bg: "#f2bf48", bg2: "#f8d572", ink: "#3a2100", pop: "#b23a0c", onPop: "#ffffff" },
    cup: {
      liquid: ["#ffc94a", "#f2801f"],
      swirl: "#ffe7a3",
      cream: null,
      topping: "fruit",
      toppingColor: "#ff9f1c",
      straw: "#3a2100",
    },
    particles: [
      { kind: "mango", x: 30, y: 16, size: 8, rotate: -15, depth: 0.6 },
      { kind: "passion", x: 72, y: 14, size: 9, rotate: 20, depth: 0.5 },
      { kind: "ice", x: 77, y: 42, size: 7, rotate: 8, depth: 0.7 },
      { kind: "passion", x: 38, y: 87, size: 13, rotate: -10, depth: 1 },
      { kind: "mango", x: 37, y: 66, size: 6, rotate: 25, depth: 0.4 },
      { kind: "mango", x: 66, y: 81, size: 10, rotate: -30, depth: 0.9 },
      { kind: "leaf", x: 82, y: 72, size: 8, rotate: 200, depth: 0.6 },
    ],
  },
  {
    slug: "blue-hour",
    name: "Blue Hour",
    kind: "Wild blueberry, lavender, cream",
    word: "Blue",
    tagline: "Late light, poured cold.",
    description:
      "Wild blueberries crushed with a whisper of lavender, cold milk and a soft cream cap. Floral, never soapy.",
    notes: ["Wild blueberries", "Lavender", "Cream cap"],
    price: 650,
    hero: { kind: "blueberry", name: "Wild blueberries", story: "The small, dark ones. More flavour per berry, so we use them whole and skip the syrup." },
    theme: { bg: "#4a3bb0", bg2: "#6352c8", ink: "#ffffff", pop: "#e6dcff", onPop: "#2a1c7a" },
    cup: {
      liquid: ["#c6a6f0", "#7a4fc9"],
      swirl: "#f3ecff",
      cream: "#f8f4ff",
      topping: "berries",
      toppingColor: "#3b3fa8",
      straw: "#2a1c7a",
    },
    particles: [
      { kind: "blueberry", x: 30, y: 15, size: 7, rotate: 0, depth: 0.6 },
      { kind: "lavender", x: 71, y: 14, size: 10, rotate: 30, depth: 0.45 },
      { kind: "blueberry", x: 77, y: 40, size: 6, rotate: 0, depth: 0.75 },
      { kind: "blueberry", x: 38, y: 87, size: 12, rotate: 0, depth: 1 },
      { kind: "lavender", x: 37, y: 66, size: 8, rotate: -40, depth: 0.4 },
      { kind: "drop", x: 66, y: 80, size: 7, rotate: 15, depth: 0.7 },
      { kind: "blueberry", x: 82, y: 74, size: 9, rotate: 0, depth: 0.9 },
    ],
  },
  {
    slug: "night-shift",
    name: "Night Shift",
    kind: "70% chocolate, espresso, milk",
    word: "Night",
    tagline: "For the late ones.",
    description:
      "Melted 70% dark chocolate, a double espresso and cold milk, blended over ice and finished with chocolate shavings.",
    notes: ["70% dark chocolate", "Double espresso", "Chocolate shavings"],
    price: 695,
    hero: { kind: "chocolate", name: "Dark chocolate", story: "70% cacao, melted slowly into espresso rather than stirred in as powder. You can taste the difference." },
    theme: { bg: "#23150e", bg2: "#3d281c", ink: "#f6e7d6", pop: "#d99a5b", onPop: "#23150e" },
    cup: {
      liquid: ["#9a6a4a", "#3b2115"],
      swirl: "#e8d2bd",
      cream: "#f5e9dc",
      topping: "chocolate",
      toppingColor: "#3b2115",
      straw: "#120a06",
    },
    particles: [
      { kind: "chocolate", x: 30, y: 15, size: 8, rotate: -20, depth: 0.6 },
      { kind: "bean", x: 72, y: 15, size: 7, rotate: 30, depth: 0.45 },
      { kind: "chocolate", x: 77, y: 42, size: 7, rotate: 15, depth: 0.7 },
      { kind: "chocolate", x: 38, y: 87, size: 13, rotate: -35, depth: 1 },
      { kind: "bean", x: 37, y: 66, size: 6, rotate: 60, depth: 0.4 },
      { kind: "drop", x: 66, y: 81, size: 7, rotate: -10, depth: 0.8 },
      { kind: "bean", x: 82, y: 72, size: 9, rotate: 140, depth: 0.9 },
    ],
  },
];

export const drinkHash = (slug: string) => `#drink-${slug}`;
