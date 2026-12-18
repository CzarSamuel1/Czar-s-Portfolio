import type { Metadata } from "next";
import { Bricolage_Grotesque, Doto, JetBrains_Mono, Caveat } from "next/font/google";
import { CursorChip } from "@/components/canvas/CursorChip";
import "./globals.css";

const body = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
// Headings inside pages use the same grotesque; --font-display is kept so
// existing pages/MDX keep working without edits.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const pixel = Doto({
  subsets: ["latin"],
  variable: "--font-pixel",
  axes: ["ROND"],
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
const hand = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://czar-s-portfolio-25lv.vercel.app"),
  title: {
    default: "Samuel Monday | Product Designer & Builder",
    template: "%s | Samuel Monday",
  },
  description:
    "Samuel Monday is a Lagos-based product designer and builder creating thoughtful digital products, business systems and software experiences.",
  openGraph: {
    title: "Samuel Monday | Product Designer & Builder",
    description:
      "A Lagos-based product designer and builder creating thoughtful digital products, business systems and software experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${pixel.variable} ${mono.variable} ${hand.variable}`}
    >
      <body>
        {children}
        <CursorChip />
      </body>
    </html>
  );
}
