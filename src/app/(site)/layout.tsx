import { ContactProvider } from "@/components/contact/contact-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getSiteSettings } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <ContactProvider email={settings.social.email}>
      <SiteHeader siteName={settings.name} />
      <main id="main" className="flex-1 py-6 sm:py-10">
        {children}
      </main>
      <SiteFooter name={settings.name} social={settings.social} />
    </ContactProvider>
  );
}
