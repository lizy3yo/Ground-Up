import { drinks } from "@/lib/drinks";

const CUP = "M40 182 H260 L232 505 Q230 518 216 518 H84 Q70 518 68 505 Z";

// Every gradient, clip path and filter the illustrations use, rendered once per page.
// Many inline SVGs share these ids instead of each defining (and duplicating) them.
export function SvgDefs() {
  return (
    // color is pinned: if these defs inherited the fading text colour, every gradient, clip
    // and filter would be invalidated each frame of a theme fade, redrawing every illustration.
    <svg aria-hidden width="0" height="0" color="#000" className="absolute">
      <defs>
        {drinks.map(({ slug, cup }) => (
          <linearGradient key={slug} id={`liquid-${slug}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={cup.liquid[0]} />
            <stop offset="1" stopColor={cup.liquid[1]} />
          </linearGradient>
        ))}
        <clipPath id="cup-clip">
          <path d={CUP} />
        </clipPath>

        {/* Cup: plastic gloss, round-body shading, depth, floor shadow */}
        <linearGradient id="cup-gloss" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".16" stopColor="#fff" stopOpacity=".06" />
          <stop offset=".78" stopColor="#fff" stopOpacity="0" />
          <stop offset=".93" stopColor="#fff" stopOpacity=".2" />
        </linearGradient>
        <linearGradient id="cup-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".34" />
          <stop offset=".14" stopColor="#000" stopOpacity=".06" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".08" />
          <stop offset=".62" stopColor="#000" stopOpacity="0" />
          <stop offset=".86" stopColor="#000" stopOpacity=".14" />
          <stop offset="1" stopColor="#000" stopOpacity=".4" />
        </linearGradient>
        <linearGradient id="cup-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".05" />
          <stop offset=".2" stopColor="#fff" stopOpacity="0" />
          <stop offset=".75" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
        <radialGradient id="cup-shadow">
          <stop offset="0" stopColor="#000" stopOpacity=".45" />
          <stop offset=".6" stopColor="#000" stopOpacity=".15" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="straw-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".1" />
          <stop offset=".3" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id="lid-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".6" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#fff" stopOpacity=".22" />
        </linearGradient>

        {/* Shared shading: any base colour + this overlay reads as a lit, rounded form */}
        <radialGradient id="lobe" cx=".36" cy=".3" r=".78">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset=".38" stopColor="#fff" stopOpacity="0" />
          <stop offset=".78" stopColor="#000" stopOpacity=".04" />
          <stop offset="1" stopColor="#000" stopOpacity=".26" />
        </radialGradient>
        <radialGradient id="ing-glint" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ing-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>

        {/* Ingredients */}
        <linearGradient id="ing-leaf" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2f6a17" />
          <stop offset=".55" stopColor="#5f9e2a" />
          <stop offset="1" stopColor="#a9d35a" />
        </linearGradient>
        <linearGradient id="ing-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".38" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".25" />
        </linearGradient>
        <radialGradient id="ing-bean" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#a86c3e" />
          <stop offset=".55" stopColor="#5c3018" />
          <stop offset="1" stopColor="#2a1208" />
        </radialGradient>
        <radialGradient id="ing-strawberry" cx=".4" cy=".3" r=".85">
          <stop offset="0" stopColor="#ff7088" />
          <stop offset=".45" stopColor="#e0254c" />
          <stop offset="1" stopColor="#7a0a24" />
        </radialGradient>
        <linearGradient id="ing-calyx" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#74b743" />
          <stop offset="1" stopColor="#2c6a19" />
        </linearGradient>
        <radialGradient id="ing-blueberry" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#7f8fe8" />
          <stop offset=".5" stopColor="#3a3a9c" />
          <stop offset="1" stopColor="#14123f" />
        </radialGradient>
        <radialGradient id="ing-bloom" cx=".5" cy=".5" r=".5">
          <stop offset=".55" stopColor="#dfe3ff" stopOpacity="0" />
          <stop offset="1" stopColor="#dfe3ff" stopOpacity=".35" />
        </radialGradient>
        <radialGradient id="ing-bud" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#c4a8f5" />
          <stop offset="1" stopColor="#5a3aa8" />
        </radialGradient>
        <radialGradient id="ing-rind" cx=".4" cy=".35" r=".75">
          <stop offset="0" stopColor="#8e4590" />
          <stop offset="1" stopColor="#3a1038" />
        </radialGradient>
        <radialGradient id="ing-pulp" cx=".45" cy=".4" r=".7">
          <stop offset="0" stopColor="#ffd866" />
          <stop offset="1" stopColor="#e08a0c" />
        </radialGradient>
        <radialGradient id="ing-drop" cx=".35" cy=".35" r=".8">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".7" stopColor="#f1ece4" />
          <stop offset="1" stopColor="#cfc6b8" />
        </radialGradient>
        <linearGradient id="ing-ice" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset=".5" stopColor="#d6ecff" stopOpacity=".45" />
          <stop offset="1" stopColor="#9cc6e8" stopOpacity=".6" />
        </linearGradient>

        {/* Filters: soft edges for milk swirls, highlights and shadows; fine grain for foam */}
        <filter id="blur-1" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1" />
        </filter>
        <filter id="blur-3" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="blur-6" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.3 .9" result="dots" />
          <feComposite in="dots" in2="SourceGraphic" operator="in" result="speck" />
          <feComponentTransfer in="speck" result="faint">
            <feFuncA type="linear" slope=".14" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="faint" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
