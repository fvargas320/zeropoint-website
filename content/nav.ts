import { drills } from "./drills";
import { guidePath, guides } from "./guides";
import { tools } from "./tools";

export type Link = { href: string; label: string };

/** Plain header links, after the Features and Matches menus: with them, an
    index of Home's sections. Privacy and Support live in the footer (and the
    mobile drawer) to keep the bar short. */
export const headerNav: Link[] = [
  { href: "/#pro", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

/** Extra links only the mobile drawer shows. */
export const drawerNav: Link[] = [
  { href: "/#privacy", label: "Privacy" },
  { href: "/support", label: "Support" },
];

export type MenuLink = Link & { note: string };

/** The header's Features menu: a page where one exists, else Home's section. */
export const featuresNav: MenuLink[] = [
  { href: "/#features", label: "All features", note: "Log, armory, costs, training and crews" },
  { href: "/shooting-log-app", label: "Shooting log", note: "Every session in seconds" },
  { href: "/ammo-inventory-app", label: "Ammo inventory", note: "Know before a caliber runs dry" },
  { href: "/#rail-inventory", label: "Firearms & maintenance", note: "Your armory, with maintenance alerts" },
  { href: "/#web-app", label: "Web app", note: "Your whole log on the big screen" },
  { href: "/#next", label: "What's next", note: "What we plan to build" },
];

/** Home's Matches section and the sports with their own page. */
export const matchesNav: MenuLink[] = [
  { href: "/#matches", label: "Match analysis", note: "Import results, see where points went" },
  { href: "/uspsa", label: "USPSA", note: "See exactly where you lost points" },
  { href: "/idpa", label: "IDPA", note: "See where your seconds went" },
];

/** The header's Resources menu: the hubs first, then the pages people
    search for most. Every guide and tool is also in the footer. */
export const resourcesNav: MenuLink[] = [
  { href: "/guides", label: "All guides", note: "Targets, divisions, classes and results" },
  { href: "/tools", label: "Free calculators", note: "Hit factor, power factor, classification" },
  { href: "/drills", label: "Pistol drills", note: "Bill Drill, El Presidente, Dot Torture, par times" },
  { href: "/guides/printable-shooting-targets", label: "Printable targets", note: "26 free PDFs, from bullseyes to zombies" },
  { href: "/guides/uspsa-target-dimensions", label: "Target dimensions", note: "USPSA and IDPA, with free to-scale PDFs" },
  { href: "/guides/practiscore-results", label: "Reading PractiScore results", note: "Hit factor, stage points and percent" },
  { href: "/guides/idpa-vs-uspsa", label: "IDPA vs USPSA", note: "Scoring, divisions and classes side by side" },
];

export const legalNav: Link[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export const footerNav: Link[] = [
  { href: "https://app.zeropointlog.com", label: "Web app" },
  { href: "/uspsa", label: "USPSA" },
  { href: "/idpa", label: "IDPA" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/your-data", label: "Your data" },
  { href: "/shooting-log-app", label: "Shooting log app" },
  { href: "/ammo-inventory-app", label: "Ammo inventory app" },
];

/** The footer's link groups under the main row: every free tool and guide,
    so each new page has a link in from every page. */
export const footerGroups: { title: string; href: string; links: Link[] }[] = [
  { title: "Free tools", href: "/tools", links: tools.map((t) => ({ href: `/tools/${t.slug}`, label: t.h1 })) },
  { title: "Guides", href: "/guides", links: guides.map((g) => ({ href: `/guides/${g.slug}`, label: g.crumb })) },
  { title: "Drills", href: "/drills", links: drills.map((g) => ({ href: guidePath(g), label: g.crumb })) },
];
