export const site = {
  name: "Ground Up",
  tagline: "Cold drinks, built from one ingredient up.",
  description:
    "Ground Up is a cold-drinks bar. Six drinks, each built around one ingredient: matcha, coffee, strawberries, mango, wild blueberries and dark chocolate.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { label: "Drinks", href: "#drinks" },
    { label: "Lineup", href: "#lineup" },
    { label: "Sourcing", href: "#sourcing" },
    { label: "Newsletter", href: "#newsletter" },
  ],
};
