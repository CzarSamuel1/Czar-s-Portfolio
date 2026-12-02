/**
 * Single source of truth for portfolio projects.
 *
 * To add a project:
 *  1. Add an entry to `projects` below (pick a `section`).
 *  2. Drop real exports in /public/images/projects/<slug>/ and set isPlaceholder: false.
 *  3. Optional: add src/content/case-studies/<slug>.mdx and set hasCaseStudy: true.
 * Nothing else needs editing — pages, cards, sitemap and "up next" all read from here.
 */

/** featured = big stacked panels · more = secondary product work · brand = identity / visual */
export type ProjectSection = "featured" | "more" | "brand";

export interface Project {
  /** URL slug. Case-study MDX (if any) must be src/content/case-studies/<slug>.mdx */
  slug: string;
  title: string;
  section: ProjectSection;
  /** Shown as "A · B · C" on cards and the case-study header. Order matters. */
  tags: string[];
  /** One-line pitch shown on cards, the homepage stack and page metadata */
  summary: string;
  role: string;
  timeline: string;
  year: string;
  /** Live product URL, if publicly viewable. Omit if none. */
  liveUrl?: string;
  /** Path under /public/images/projects/<slug>/ */
  heroImage: string;
  /** Render a typographic cover instead of an image while keeping the project public. */
  textOnly?: boolean;
  hasCaseStudy: boolean;
  /**
   * true = no real assets yet. Featured projects still render a titled shell;
   * other sections hide placeholders in production (visible in `next dev`).
   */
  isPlaceholder: boolean;
}

export const projects: Project[] = [
  // ───────────── Featured product work ─────────────
  {
    slug: "deysure",
    title: "DeySure Monitor",
    section: "featured",
    tags: ["SaaS", "Developer Tools", "Product Design & Development"],
    summary:
      "A monitoring platform for application errors, uptime checks, incidents and operational alerts.",
    role: "Product Designer & Developer",
    timeline: "Ongoing",
    year: "2026",
    liveUrl: "https://monitor.deysure.space",
    heroImage: "/images/projects/deysure/hero.png",
    hasCaseStudy: true,
    isPlaceholder: true,
  },
  {
    slug: "mickkystore",
    title: "MickkyStore",
    section: "featured",
    tags: ["Retail Operations", "ERP", "Internal Product"],
    summary: "Designing the operational system behind a multi-branch gadget business.",
    role: "Head of IT · Product Designer & Developer",
    timeline: "Ongoing",
    year: "2025–2026",
    liveUrl: "https://mickkystore.shop",
    heroImage: "/images/projects/mickkystore/hero.png",
    hasCaseStudy: true,
    isPlaceholder: true,
  },
  {
    slug: "ikejahub",
    title: "IkejaHub",
    section: "featured",
    tags: ["SaaS", "Retail Operations", "Product Development"],
    summary:
      "Built a multi-tenant workspace for Nigerian gadget dealers, bringing shop management, inventory, POS, sales, customers and expenses into one operations platform.",
    role: "Product Designer & Software Developer",
    timeline: "2026",
    year: "2026",
    // The Vercel deployment currently has access protection enabled.
    heroImage: "/images/projects/ikejahub/hero.png",
    textOnly: true,
    hasCaseStudy: false,
    isPlaceholder: false,
  },
  {
    slug: "swiftbeds",
    title: "SwiftBeds",
    section: "featured",
    tags: ["Hospitality", "Booking", "Product Design"],
    summary: "Product design for a hospitality booking experience. The company has since ceased operations.",
    role: "Product Designer",
    timeline: "~2 weeks (design)",
    year: "2025",
    heroImage: "/images/projects/swiftbeds/hero.png",
    hasCaseStudy: true,
    isPlaceholder: true,
  },
  {
    slug: "letstudy-portal",
    title: "LetStudy Portal",
    section: "featured",
    tags: ["EdTech", "Product Design"],
    summary: "A live education portal designed to support digital learning workflows.",
    role: "Product Designer",
    timeline: "~2 months (design)",
    year: "2025",
    liveUrl: "https://letstudyportal.com",
    heroImage: "/images/projects/letstudy-portal/hero.png",
    hasCaseStudy: true,
    isPlaceholder: true,
  },

  // ───────────── More product work ─────────────
  {
    slug: "bbarive",
    title: "Bbarive",
    section: "more",
    tags: ["Product Design"],
    summary: "Product design for a Canadian transportation company.",
    role: "Product Designer",
    timeline: "TBC",
    year: "2024",
    heroImage: "/images/projects/bbarive/hero.png",
    textOnly: true,
    hasCaseStudy: false,
    isPlaceholder: false,
  },
  {
    slug: "emr-lifepoint",
    title: "EMR Lifepoint",
    section: "more",
    tags: ["Healthcare", "Product Design"],
    summary: "TBC — write once real materials are in.",
    role: "Designer",
    timeline: "TBC",
    year: "TBC",
    heroImage: "/images/projects/emr-lifepoint/hero.png",
    hasCaseStudy: false,
    isPlaceholder: true,
  },
  // Farmsville intentionally NOT listed — covered by an NDA. Do not add until
  // it is confirmed exactly what can be shown (see CONTENT.md).

  // ───────────── Brand & visual ─────────────
  {
    slug: "trivarse",
    title: "Trivarse",
    section: "brand",
    tags: ["Brand Identity", "Visual Design"],
    summary: "Brand identity and visual design.",
    role: "Designer",
    timeline: "TBC",
    year: "2024",
    heroImage: "/images/projects/trivarse/hero.png",
    hasCaseStudy: false,
    isPlaceholder: true,
  },
];

/** Placeholders are visible while developing, hidden in production (featured excepted). */
const showPlaceholders = process.env.NODE_ENV !== "production";
export const isVisible = (p: Project) => !p.isPlaceholder || showPlaceholders;

export const kicker = (p: Project) => p.tags.join(" · ");

export const featuredProjects = projects.filter((p) => p.section === "featured");
export const moreProjects = projects.filter((p) => p.section === "more" && isVisible(p));
export const brandProjects = projects.filter((p) => p.section === "brand" && isVisible(p));

/** Everything that may be linked to / rendered as a page right now. */
export const publicProjects = projects.filter((p) => p.section === "featured" || isVisible(p));
