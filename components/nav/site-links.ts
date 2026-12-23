import { auditsLink, docsLink } from "@/lib/links";

export type SiteLink = { href: string; label: string; external?: boolean };

export const scheduleDemoLink =
  "https://calendly.com/lewis-sundialprotocol/new-meeting";

// Header and phone menu.
export const mainLinks: SiteLink[] = [
  { href: "/l2", label: "L2" },
  { href: "/solutions", label: "Solutions" },
  { href: "/company", label: "Company" },
  { href: "/news", label: "News" },
  { href: "/resources", label: "Resources" },
];

// Shown under the main links in the phone menu.
export const moreLinks: SiteLink[] = [
  { href: "/alchemy", label: "Alchemy" },
  { href: "/resources/whitepaper", label: "Whitepaper" },
  { href: docsLink, label: "Documentation", external: true },
  { href: auditsLink, label: "Audits and Reviews", external: true },
];

export const footerGroups: { title: string; links: SiteLink[] }[] = [
  {
    title: "Protocol",
    links: [
      { href: "/l2", label: "L2" },
      { href: "/solutions", label: "Solutions" },
      { href: "/alchemy", label: "Alchemy" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/resources", label: "All Resources" },
      { href: docsLink, label: "Documentation", external: true },
      { href: "/resources/whitepaper", label: "Whitepaper" },
      { href: auditsLink, label: "Audits and Reviews", external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/company", label: "About Sundial" },
      { href: "/news", label: "News" },
      {
        href: "https://share-na2.hsforms.com/2u5VZYZfzSfmIHQKtEJcgQg40ejm1",
        label: "Get Updates",
        external: true,
      },
      { href: scheduleDemoLink, label: "Talk To Us", external: true },
    ],
  },
];

// aria-current for a link: "page" on the page itself, "true" on pages below it
// (a news article is still in the News section).
export function currentState(
  href: string,
  pathname: string,
): "page" | "true" | undefined {
  if (pathname === href) return "page";
  return pathname.startsWith(`${href}/`) ? "true" : undefined;
}
