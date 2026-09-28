import type { FooterLink, FooterLinkGroup } from "@/types/footer";

export const footerLinkGroups = [
  {
    title: "Travel",
    links: [
      { label: "Packages", href: "#packages" },
      { label: "Plane", href: "#plane" },
      { label: "Train", href: "#train" },
      { label: "Hotel", href: "#hotel" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "Instagram", href: "#instagram" },
      { label: "Twitter", href: "#twitter" },
      { label: "Facebook", href: "#facebook" },
      { label: "LinkedIn", href: "#linkedin" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Contact", href: "#contact" },
      { label: "Cookies", href: "#cookies" },
      { label: "Sitemap", href: "#sitemap" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#about" },
      { label: "Blog", href: "#blog" },
      { label: "News", href: "#news" },
      { label: "Careers", href: "#careers" },
    ],
  },
] satisfies FooterLinkGroup[];

export const footerLegalLinks = [
  { label: "Terms & conditions", href: "#terms" },
  { label: "Privacy policy", href: "#privacy" },
] satisfies FooterLink[];
