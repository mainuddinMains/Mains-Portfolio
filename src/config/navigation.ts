export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "Experience", href: "/experience" },
  { label: "Conferences", href: "/conferences" },
  { label: "Activities", href: "/activities" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" },
];

export const footerNav: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "Experience", href: "/experience" },
  { label: "Conferences", href: "/conferences" },
  { label: "Activities", href: "/activities" },
  { label: "Tech notes", href: "/notes" },
];

/** Public source code of this site, linked from the footer. */
export const siteRepoUrl = "https://github.com/mainuddinMains/Mains-Portfolio";
