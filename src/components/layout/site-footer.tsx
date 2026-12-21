import Link from "next/link";
import type { SocialLinks } from "@/domain/content";
import { ReferencesLink } from "@/components/contact/contact-provider";
import { Container } from "@/components/ui/container";
import { footerNav, siteRepoUrl } from "@/config/navigation";

const labels: Record<keyof SocialLinks, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  scholar: "Google Scholar",
  twitter: "X",
  email: "Email",
};

export async function SiteFooter({ name, social }: { name: string; social: SocialLinks }) {
  // Cached so the build-time year is part of the static shell.
  "use cache";
  const links = (Object.keys(labels) as (keyof SocialLinks)[])
    .filter((key) => social[key] && key !== "email")
    .map((key) => ({ key, label: labels[key], href: social[key] as string }));

  return (
    <footer className="mt-auto border-t border-border py-8 text-sm text-muted">
      <Container className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-accent-text hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {links.length > 0 && (
            <ul className="flex flex-wrap gap-4">
              {links.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    target="_blank"
                    className="hover:text-foreground"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {social.email && <span>{social.email} ·</span>}
          <span>
            Built with Next.js and Sanity ·{" "}
            <a
              href={siteRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-text hover:underline"
            >
              how this site works
            </a>
          </span>
        </p>
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-body">
          <span className="font-semibold text-foreground">References available on request.</span>
          <ReferencesLink />
        </p>
        <p>
          © {new Date().getFullYear()} {name}
        </p>
      </Container>
    </footer>
  );
}
