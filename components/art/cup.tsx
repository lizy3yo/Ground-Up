import type { Drink, IngredientKind } from "@/lib/drinks";
import { ingredientShapes } from "./ingredient";

type Props = { drink: Pick<Drink, "slug" | "name" | "kind" | "cup">; className?: string; decorative?: boolean };

const CUP = "M40 182 H260 L232 505 Q230 518 216 518 H84 Q70 518 68 505 Z";

// Same numbers on server and client for a given drink, so hydration matches.
// Rounded, because Math.sin/cos may differ in the last digit between Node and the browser.
function seeded(seed: string) {
  let h = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return () => (h = (h * 1664525 + 1013904223) >>> 0) / 2 ** 32;
}
const round = (v: number) => Math.round(v * 100) / 100;

// Drops a 100×100 ingredient into the cup's coordinate space.
const place = (kind: IngredientKind, x: number, y: number, size: number, rotate = 0) => (
  <g key={`${kind}${x}${y}`} transform={`translate(${x - size / 2} ${y - size / 2}) rotate(${rotate} ${size / 2} ${size / 2}) scale(${size / 100})`}>
    {ingredientShapes[kind]}
  </g>
);

// Piped whipped cream: rows of lit lobes, back row first.
const TIERS: [y: number, r: number, xs: number[]][] = [
  [124, 15, [131, 150, 169]],
  [144, 20, [94, 117, 140, 163, 186, 208]],
  [166, 24, [62, 91, 121, 151, 181, 211, 239]],
];
const DRIZZLE =
  "M62 170 C 80 142, 100 178, 122 148 C 138 124, 156 158, 172 130 C 186 110, 204 152, 222 138 C 232 132, 240 152, 242 166 M86 176 C 112 158, 150 180, 196 162 C 214 154, 228 166, 234 178 M128 124 C 140 112, 160 116, 170 126";

const glossy = (d: string, color: string, width: number) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke="#000" strokeOpacity=".22" strokeWidth={width} transform="translate(1 2)" />
    <path d={d} stroke={color} strokeWidth={width} />
    <path d={d} stroke="#fff" strokeOpacity=".55" strokeWidth={width / 4} transform="translate(-1 -1.4)" />
  </g>
);

// Vector stand-in for a product photo. Swap for <Image> once real renders exist
// (see .claude/skills/immersive-showcase/references/assets.md); props stay the same.
export function Cup({ drink: { slug, name, kind, cup }, className, decorative = false }: Props) {
  const label = `${name}: ${kind.toLowerCase()}, in a clear cup with a dome lid`;
  const rand = seeded(slug);
  const syrup = cup.topping === "berries" ? cup.liquid[1] : cup.toppingColor;

  const drops = Array.from({ length: 44 }, () => {
    const y = 198 + rand() * 296;
    const half = 98 - ((y - 182) / 336) * 28;
    return { x: round(150 + (rand() * 2 - 1) * half), y: round(y), r: round(1.2 + rand() ** 2 * 3.6) };
  });
  const runs = [60, 96, 140, 186, 224, 244].map((x) => ({ x, len: round(50 + rand() * 170), w: round(6 + rand() * 5), sway: round(4 + rand() * 9) }));
  const dust = Array.from({ length: cup.topping === "powder" ? 90 : cup.topping === "chocolate" ? 40 : 0 }, () => {
    const a = rand() * Math.PI * 2, d = Math.sqrt(rand());
    return { x: round(150 + Math.cos(a) * d * 86), y: round(140 + Math.sin(a) * d * 32), r: round(0.8 + rand() * 1.5), o: round(0.5 + rand() * 0.5) };
  });

  return (
    // color is pinned (the art never uses currentColor) so a theme fade doesn't restyle every shape each frame.
    <svg viewBox="0 0 300 540" color="#000" className={className} {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": label })}>
      {/* Floor shadow */}
      <ellipse cx="150" cy="522" rx="122" ry="16" fill="url(#cup-shadow)" />
      <ellipse cx="150" cy="517" rx="78" ry="5" fill="#000" opacity=".35" filter="url(#blur-3)" />

      {/* Straw: drawn first so the drink and the clear lid sit over it */}
      <g transform="rotate(5.9 168 128)">
        <rect x="159" y="6" width="18" height="244" rx="3" fill={cup.straw} />
        <rect x="159" y="6" width="18" height="244" rx="3" fill="url(#straw-shade)" />
      </g>

      {/* The drink, seen through the plastic */}
      <g clipPath="url(#cup-clip)">
        <rect x="30" y="170" width="240" height="360" fill={`url(#liquid-${slug})`} />
        <g fill="none" stroke={cup.swirl} strokeLinecap="round" filter="url(#blur-3)">
          <path d="M30 252 C 90 214, 150 302, 270 236" strokeWidth="26" opacity=".6" />
          <path d="M30 332 C 120 300, 160 382, 270 320" strokeWidth="14" opacity=".45" />
          <path d="M40 424 C 100 402, 190 462, 270 412" strokeWidth="10" opacity=".35" />
          <path d="M62 200 C 72 262, 52 322, 82 402" strokeWidth="12" opacity=".4" />
          <path d="M232 210 C 222 282, 246 352, 216 462" strokeWidth="9" opacity=".35" />
        </g>
        <g fill="none" stroke={cup.liquid[1]} strokeLinecap="round" filter="url(#blur-6)" opacity=".55">
          <path d="M60 292 C 120 272, 170 332, 250 282" strokeWidth="16" />
          <path d="M80 472 C 140 452, 180 492, 230 462" strokeWidth="18" />
        </g>
        {cup.topping === "fruit" ? (
          <g filter="url(#blur-1)" opacity=".85">
            {place("mango", 104, 300, 44, 12)}
            {place("mango", 192, 362, 40, -20)}
            {place("mango", 132, 436, 36, 30)}
            {place("passion", 196, 268, 30, 10)}
          </g>
        ) : (
          cup.topping !== "powder" && (
          <g filter="url(#blur-1)">
            {runs.map(({ x, len, w, sway }) => {
              const d = `M${x} 184 C ${x + sway} ${184 + len * 0.3}, ${x - sway} ${184 + len * 0.6}, ${x + sway / 3} ${184 + len}`;
              return (
                <g key={x}>
                  {glossy(d, syrup, w)}
                  <circle cx={x + sway / 3} cy={184 + len} r={w * 0.7} fill={syrup} />
                </g>
              );
            })}
          </g>
          )
        )}
        <g filter="url(#blur-1)" opacity=".6">
          {place("ice", 94, 214, 52, -14)}
          {place("ice", 202, 222, 46, 18)}
          {place("ice", 148, 238, 40, 6)}
        </g>
        <rect x="40" y="170" width="220" height="360" fill="url(#cup-shade)" />
        <rect x="40" y="182" width="220" height="336" fill="url(#cup-depth)" />
      </g>

      {/* Sticker on the outside of the cup */}
      <circle cx="150" cy="356" r="47" fill="#000" opacity=".2" filter="url(#blur-3)" />
      <circle cx="150" cy="352" r="46" fill="#fff" />
      <circle cx="150" cy="352" r="46" fill="url(#lobe)" opacity=".3" />
      <circle cx="150" cy="352" r="40" fill="none" stroke={cup.straw} strokeWidth="2.5" />
      <text x="150" y="358" textAnchor="middle" fontFamily="var(--ff-serif)" fontSize="30" fill={cup.straw}>
        GU
      </text>
      <text x="150" y="374" textAnchor="middle" fontFamily="var(--ff-sans)" fontWeight="700" fontSize="7.5" letterSpacing="1.6" fill={cup.straw}>
        GROUND UP
      </text>

      {/* Condensation */}
      <g clipPath="url(#cup-clip)">
        {drops.map(({ x, y, r }, i) => (
          <g key={i}>
            {r > 3.8 && <path d={`M${x} ${y + r} q ${r * 0.3} ${r * 3} 0 ${r * 5}`} fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth={r * 0.5} strokeLinecap="round" />}
            <ellipse cx={x + r * 0.25} cy={y + r * 0.35} rx={r} ry={r * 1.25} fill="#000" opacity=".14" />
            <ellipse cx={x} cy={y} rx={r} ry={r * 1.25} fill="#fff" opacity=".32" />
            <circle cx={x - r * 0.35} cy={y - r * 0.45} r={r * 0.38} fill="#fff" opacity=".9" />
          </g>
        ))}
      </g>

      {/* Cup wall: gloss, highlights, ridges, rim */}
      <path d={CUP} fill="url(#cup-gloss)" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
      <path d="M60 198 C 64 300, 74 420, 86 500" stroke="#fff" strokeOpacity=".5" strokeWidth="12" fill="none" strokeLinecap="round" filter="url(#blur-3)" />
      <path d="M64 200 C 68 300, 78 420, 89 498" stroke="#fff" strokeOpacity=".75" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M244 204 C 238 300, 230 420, 220 500" stroke="#fff" strokeOpacity=".4" strokeWidth="3" fill="none" strokeLinecap="round" filter="url(#blur-1)" />
      <path d="M72 486 Q150 494 228 486 M73 496 Q150 504 227 496" stroke="#fff" strokeOpacity=".28" strokeWidth="1.5" fill="none" />

      {/* What sits under the dome */}
      {cup.cream ? (
        <g>
          <g filter="url(#grain)">
            <path d="M44 184 C 40 166, 70 156, 150 156 C 230 156, 262 166, 256 184 Z" fill={cup.cream} />
            <path d="M150 104 C 161 110, 168 122, 150 130 C 132 122, 139 110, 150 104 Z" fill={cup.cream} />
            <path d="M150 104 C 161 110, 168 122, 150 130 C 132 122, 139 110, 150 104 Z" fill="url(#lobe)" />
            {TIERS.map(([y, r, xs]) =>
              xs.map((x, i) => {
                const cy = y + (i % 2 ? 3 : -2);
                return (
                  <g key={`${x}${y}`}>
                    <circle cx={x} cy={cy} r={r} fill={cup.cream!} />
                    <circle cx={x} cy={cy} r={r} fill="url(#lobe)" />
                  </g>
                );
              }),
            )}
          </g>
          <Topping cup={cup} dust={dust} />
        </g>
      ) : (
        <g>
          <ellipse cx="150" cy="186" rx="112" ry="12" fill={cup.liquid[0]} />
          <ellipse cx="130" cy="183" rx="70" ry="5" fill="#fff" opacity=".3" />
          {place("ice", 94, 164, 58, -12)}
          {place("ice", 206, 164, 54, 14)}
          {place("passion", 200, 142, 56, 15)}
          {place("mango", 120, 152, 56, 8)}
          {place("mango", 166, 146, 46, -16)}
          {place("leaf", 146, 124, 44, -30)}
        </g>
      )}

      {/* Dome lid and its rim */}
      <path d="M30 182 Q30 194 150 196 Q270 194 270 182 Q270 172 150 170 Q30 172 30 182 Z" fill="#fff" fillOpacity=".16" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
      <path d="M34 182 C 34 74, 266 74, 266 182 Z" fill="url(#lid-sheen)" stroke="#fff" strokeOpacity=".65" strokeWidth="2.5" />
      <path d="M58 156 C 64 116, 96 92, 132 86" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="14" strokeLinecap="round" filter="url(#blur-3)" />
      <path d="M60 152 C 66 116, 96 94, 130 88" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M226 118 C 236 130, 242 146, 244 162" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="171" cy="102" rx="13" ry="3.5" fill="#fff" fillOpacity=".3" stroke="#fff" strokeOpacity=".6" />
    </svg>
  );
}

function Topping({ cup, dust }: { cup: Drink["cup"]; dust: { x: number; y: number; r: number; o: number }[] }) {
  const c = cup.toppingColor;
  const dusting = (
    <g fill={c}>
      {dust.map(({ x, y, r, o }, i) => (
        <circle key={i} cx={x} cy={y} r={r} opacity={o} />
      ))}
    </g>
  );
  switch (cup.topping) {
    case "powder":
      return (
        <g>
          <ellipse cx="150" cy="130" rx="62" ry="18" fill={c} opacity=".35" filter="url(#blur-6)" />
          {dusting}
        </g>
      );
    case "drizzle":
      return glossy(DRIZZLE, c, 7);
    case "chocolate":
      return (
        <g>
          {dusting}
          {glossy(DRIZZLE, c, 7)}
          {place("chocolate", 118, 114, 24, 20)}
          {place("chocolate", 180, 120, 22, -30)}
          {place("chocolate", 150, 100, 18, 5)}
        </g>
      );
    case "berries":
      return (
        <g>
          {glossy(DRIZZLE, cup.liquid[1], 5)}
          {place("lavender", 200, 110, 66, 10)}
          {place("blueberry", 110, 124, 42, 0)}
          {place("blueberry", 190, 130, 38, 40)}
          {place("blueberry", 150, 114, 46, 15)}
          {place("blueberry", 132, 148, 32, -30)}
          {place("blueberry", 168, 150, 30, 60)}
        </g>
      );
    case "fruit":
      return null;
  }
}
