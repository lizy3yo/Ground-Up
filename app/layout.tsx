import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif } from "next/font/google";
import { SvgDefs } from "@/components/art/svg-defs";
import { drinks } from "@/lib/drinks";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--ff-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--ff-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description },
};

export const viewport: Viewport = { themeColor: drinks[0].theme.bg };

// The first drink's theme is rendered on the server, so the first paint is already in colour.
const { bg, bg2, ink, pop, onPop } = drinks[0].theme;
const firstTheme = { "--bg": bg, "--bg-2": bg2, "--ink": ink, "--pop": pop, "--on-pop": onPop } as React.CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" style={firstTheme} className={`${sans.variable} ${serif.variable} antialiased`}>
      <body className="bg-theme font-sans text-theme-ink">
        <a
          href="#main"
          className="fixed left-3 top-3 z-50 -translate-y-24 rounded-full bg-pop px-5 py-3 font-semibold text-on-pop focus:translate-y-0"
        >
          Skip to content
        </a>
        <SvgDefs />
        {children}
      </body>
    </html>
  );
}
