import type { IngredientKind } from "@/lib/drinks";

// Photo-style vector ingredients on a 100×100 grid: a base gradient for the form,
// a shared light/shade overlay, then texture (seeds, veins, crease) and a specular glint.

const glint = (cx: number, cy: number, rx: number, ry: number, rotate = -30) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#ing-glint)" transform={`rotate(${rotate} ${cx} ${cy})`} />
);

const cube = (top: string, left: string, right: string, fibre?: string) => (
  <>
    <path d="M50 12 Q53 12 86 29 Q89 31 86 33 L53 50 Q50 51.5 47 50 L14 33 Q11 31 14 29 L47 13 Q49 12 50 12 Z" fill={top} />
    <path d="M13 34 L50 52.5 L50 91 L15 73 Q13 72 13 70 Z" fill={left} />
    <path d="M50 52.5 L87 34 L87 70 Q87 72 85 73 L50 91 Z" fill={right} />
    <path d="M13 34 L50 52.5 L50 91 L15 73 Q13 72 13 70 Z M50 52.5 L87 34 L87 70 Q87 72 85 73 L50 91 Z" fill="url(#ing-face)" />
    {fibre && (
      <g stroke={fibre} strokeWidth=".9" opacity=".35" fill="none">
        <path d="M20 44 L20 72 M28 48 L28 77 M36 52 L36 81 M60 52 L60 82 M68 48 L68 78 M76 44 L76 74" />
        <path d="M26 30 L56 16 M36 36 L66 21 M46 41 L76 26" />
      </g>
    )}
    <path d="M14 31 L50 49 L86 31" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" fill="none" strokeLinejoin="round" />
    <path d="M50 50 L50 89" stroke="#fff" strokeOpacity=".3" strokeWidth="1.2" />
    {glint(40, 26, 14, 5, -25)}
  </>
);

export const ingredientShapes: Record<IngredientKind, React.ReactNode> = {
  leaf: (
    <>
      <path d="M8 66 C 14 28, 58 6, 94 7 C 93 46, 66 88, 16 85 Z" fill="url(#ing-leaf)" />
      <path d="M8 66 C 14 28, 58 6, 94 7 C 93 46, 66 88, 16 85 Z" fill="url(#ing-sheen)" />
      <path d="M8 66 C 14 28, 58 6, 94 7 C 93 46, 66 88, 16 85 Z" fill="none" stroke="#244f10" strokeOpacity=".45" strokeWidth="1" />
      <path d="M15 81 C 38 62, 62 38, 91 10" stroke="#1d4209" strokeOpacity=".35" strokeWidth="2.4" fill="none" transform="translate(1 1.2)" />
      <path d="M15 81 C 38 62, 62 38, 91 10" stroke="#e6f6bf" strokeWidth="1.8" fill="none" />
      <g stroke="#d6eea0" strokeWidth=".9" fill="none" opacity=".6">
        <path d="M30 68 C 26 58, 22 52, 16 48 M42 57 C 38 46, 36 38, 28 30 M55 45 C 52 34, 50 26, 46 18 M68 33 C 66 24, 66 18, 64 12" />
        <path d="M30 68 C 40 70, 48 74, 56 78 M42 57 C 54 58, 62 62, 72 64 M55 45 C 66 46, 74 48, 82 46 M68 33 C 76 32, 84 30, 90 26" />
      </g>
      {glint(40, 34, 16, 5, -40)}
    </>
  ),
  bean: (
    <>
      <ellipse cx="50" cy="50" rx="31" ry="41" fill="url(#ing-bean)" transform="rotate(-18 50 50)" />
      <ellipse cx="50" cy="50" rx="31" ry="41" fill="url(#lobe)" opacity=".55" transform="rotate(-18 50 50)" />
      <path d="M58 11 C 38 32, 66 62, 42 89" stroke="#b4805a" strokeOpacity=".55" strokeWidth="1.6" fill="none" transform="translate(2.5 0)" />
      <path d="M58 11 C 38 32, 66 62, 42 89" stroke="#1a0904" strokeWidth="5" fill="none" strokeLinecap="round" />
      {glint(34, 34, 6, 13, -10)}
      {glint(64, 64, 3, 7, -10)}
    </>
  ),
  caramel: cube("#f7c97f", "#d98d2d", "#a95f17"),
  mango: cube("#ffd75e", "#ffa51f", "#de7400", "#c45a00"),
  chocolate: (
    <>
      <path d="M10 34 L66 12 Q70 11 72 14 L92 56 Q93 60 89 62 L34 90 Q30 92 28 88 L8 39 Q7 36 10 34 Z" fill="#2e170b" />
      <path d="M14 36 L66 16 L86 56 L34 84 Z" fill="#4a2817" />
      <path d="M14 36 L66 16 L86 56 L34 84 Z" fill="url(#ing-face)" />
      <path d="M40 26 L60 70 M27 31 L47 77 M23 53 L78 35 M30 68 L84 48" stroke="#2a1309" strokeWidth="2.2" />
      <path d="M41 25 L61 69 M24 52 L79 34" stroke="#fff" strokeOpacity=".14" strokeWidth="1" transform="translate(-1.2 -1.2)" />
      <path d="M14 36 L66 16" stroke="#fff" strokeOpacity=".35" strokeWidth="1.4" />
      {glint(46, 30, 16, 4, -22)}
    </>
  ),
  ice: (
    <>
      <rect x="14" y="14" width="72" height="72" rx="15" fill="url(#ing-ice)" transform="rotate(4 50 50)" />
      <rect x="24" y="24" width="52" height="52" rx="10" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" transform="rotate(4 50 50)" />
      <path d="M30 70 C 44 62, 58 58, 72 40" stroke="#8ab6da" strokeOpacity=".45" strokeWidth="2" fill="none" />
      <rect x="14" y="14" width="72" height="72" rx="15" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="2" transform="rotate(4 50 50)" />
      {[[40, 46, 2.2], [56, 58, 1.6], [62, 36, 1.2], [36, 62, 1.4]].map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#fff" opacity=".7" />
      ))}
      {glint(32, 26, 16, 5, -15)}
    </>
  ),
  strawberry: (
    <>
      <path d="M50 95 C 16 78, 6 42, 22 28 C 36 18, 64 18, 78 28 C 94 42, 84 78, 50 95 Z" fill="url(#ing-strawberry)" />
      {[[30, 40], [44, 35], [58, 35], [71, 41], [24, 54], [37, 50], [51, 48], [65, 50], [77, 55], [31, 64], [45, 62], [59, 63], [71, 66], [39, 75], [53, 75], [64, 77], [47, 86]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <ellipse cx={x} cy={y} rx="3" ry="3.6" fill="#8c0a2a" opacity=".45" />
          <ellipse cx={x} cy={y - 0.4} rx="1.3" ry="2.1" fill="#f6d77c" />
          <circle cx={x - 0.5} cy={y - 1.3} r=".55" fill="#fff" opacity=".8" />
        </g>
      ))}
      <path d="M50 28 L32 18 Q40 20 44 22 L34 6 Q46 14 50 21 Q54 14 66 6 L56 22 Q60 20 68 18 Z" fill="url(#ing-calyx)" />
      <path d="M50 28 L50 12" stroke="#2c6a19" strokeWidth="2.4" strokeLinecap="round" />
      {glint(34, 38, 10, 5, -35)}
    </>
  ),
  blueberry: (
    <>
      <circle cx="50" cy="52" r="38" fill="url(#ing-blueberry)" />
      <circle cx="50" cy="52" r="38" fill="url(#ing-bloom)" />
      <path d="M50 20 L54 27 L62 25 L58 32 L64 37 L55 37 L50 43 L45 37 L36 37 L42 32 L38 25 L46 27 Z" fill="#100d33" />
      <circle cx="50" cy="32" r="4" fill="#2d2a70" />
      {glint(35, 42, 9, 13, -25)}
      {glint(66, 70, 4, 6, -25)}
    </>
  ),
  lavender: (
    <>
      <path d="M22 96 C 40 66, 56 42, 82 8" stroke="#4f6e2e" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 46 + i * 5.6, y = 58 - i * 8.2;
        return (
          <g key={i} transform={`rotate(35 ${x} ${y})`}>
            <ellipse cx={x - 4} cy={y} rx="5" ry="7.5" fill="url(#ing-bud)" />
            <ellipse cx={x + 4} cy={y + 1} rx="4.6" ry="7" fill="url(#ing-bud)" />
            <ellipse cx={x - 5} cy={y - 3} rx="1.4" ry="2.4" fill="#fff" opacity=".45" />
          </g>
        );
      })}
    </>
  ),
  passion: (
    <>
      <circle cx="50" cy="50" r="42" fill="url(#ing-rind)" />
      {[[22, 30], [78, 34], [80, 66], [24, 72], [50, 12], [50, 89]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.2" fill="#c98ac9" opacity=".5" />
      ))}
      <circle cx="50" cy="50" r="35" fill="#f4e6c2" />
      <circle cx="50" cy="50" r="31" fill="url(#ing-pulp)" />
      {[[40, 38], [56, 35], [66, 47], [50, 50], [36, 55], [62, 62], [48, 66], [30, 44], [70, 34]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="5.5" fill="#ffe592" opacity=".8" />
          <ellipse cx={x} cy={y + 0.5} rx="2.4" ry="3.2" fill="#1d1008" />
          <circle cx={x - 1.8} cy={y - 2} r="1.3" fill="#fff" opacity=".85" />
        </g>
      ))}
      {glint(36, 30, 12, 5, -30)}
    </>
  ),
  drop: (
    <>
      <path d="M50 6 C 64 32, 84 50, 84 66 A 34 32 0 0 1 16 66 C 16 50, 36 32, 50 6 Z" fill="url(#ing-drop)" />
      <path d="M22 70 A 28 26 0 0 0 78 70" stroke="#b9ad9b" strokeOpacity=".3" strokeWidth="6" fill="none" filter="url(#blur-3)" />
      {glint(38, 56, 7, 12, 20)}
      <circle cx="62" cy="76" r="2.5" fill="#fff" />
    </>
  ),
};

export function Ingredient({ kind, className, style }: { kind: IngredientKind; className?: string; style?: React.CSSProperties }) {
  return (
    // color is pinned (never used here) so a theme fade doesn't restyle every shape each frame.
    <svg viewBox="0 0 100 100" color="#000" aria-hidden className={className} style={style}>
      {ingredientShapes[kind]}
    </svg>
  );
}
