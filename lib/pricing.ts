// Prices are integers in cents so totals never drift (0.1 + 0.2).

export const sizes = [
  { id: "small", label: "Small", detail: "12 oz", extra: 0 },
  { id: "medium", label: "Medium", detail: "16 oz", extra: 75 },
  { id: "large", label: "Large", detail: "20 oz", extra: 125 },
] as const;

export const milks = [
  { id: "whole", label: "Whole", extra: 0 },
  { id: "oat", label: "Oat", extra: 50 },
  { id: "almond", label: "Almond", extra: 50 },
] as const;

export const sweetness = [
  { id: "0", label: "0%" },
  { id: "25", label: "25%" },
  { id: "50", label: "50%" },
  { id: "100", label: "100%" },
] as const;

export type Options = {
  size: (typeof sizes)[number]["id"];
  milk: (typeof milks)[number]["id"];
  sweet: (typeof sweetness)[number]["id"];
};

export const defaultOptions: Options = { size: "medium", milk: "whole", sweet: "50" };

export function unitPrice(basePrice: number, { size, milk }: Pick<Options, "size" | "milk">) {
  const sizeExtra = sizes.find((s) => s.id === size)?.extra ?? 0;
  const milkExtra = milks.find((m) => m.id === milk)?.extra ?? 0;
  return basePrice + sizeExtra + milkExtra;
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const formatPrice = (cents: number) => usd.format(cents / 100);

export const describeOptions = ({ size, milk, sweet }: Options) =>
  `${sizes.find((s) => s.id === size)?.label} · ${milks.find((m) => m.id === milk)?.label} milk · ${sweet}% sweet`;
