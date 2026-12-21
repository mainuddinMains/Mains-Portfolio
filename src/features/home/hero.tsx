import type { Education, SiteSettings } from "@/domain/content";
import { CmsImage } from "@/components/media/cms-image";
import { EmailMenu, ResumeMenu } from "@/components/contact/menus";
import { formatMonthYear } from "@/lib/utils/date";
import { LocationCard } from "./location-card";
import { PufAnimation } from "./puf-animation";

const iconLink =
  "flex size-11 items-center justify-center rounded-lg border border-border text-foreground hover:bg-surface";

export function Hero({ settings, education }: { settings: SiteSettings; education?: Education }) {
  const { social, labels, coverImage } = settings;
  const badge = settings.openToWork?.enabled && settings.openToWork.text;
  const initials = settings.name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  // With a cover photo, pull the photo up so it overlaps the banner's lower edge.
  const overlap = coverImage ? "-mt-20 ml-4 ring-4 ring-background sm:-mt-28 sm:ml-6" : "";

  return (
    <section className="@container flex flex-wrap items-start gap-x-8 gap-y-6 border-b border-border pb-12">
      {coverImage && (
        // Thin banner above the name; the photo overlaps its lower edge, LinkedIn-style.
        <div className="h-32 w-full basis-full overflow-hidden rounded-2xl bg-surface sm:h-44">
          <CmsImage
            image={coverImage}
            sizes="(min-width: 1152px) 1152px, 100vw"
            priority
            className="size-full object-cover"
          />
        </div>
      )}
      <div className="flex min-w-0 flex-[1_1_600px] flex-col gap-4">
        <div className={`flex flex-wrap gap-5 ${coverImage ? "items-end" : "items-center"}`}>
          {settings.avatar ? (
            <CmsImage
              image={settings.avatar}
              sizes="(min-width: 640px) 240px, 160px"
              priority
              className={`size-40 shrink-0 rounded-full object-cover sm:size-60 ${overlap}`}
            />
          ) : (
            <div
              aria-hidden="true"
              className={`flex size-40 shrink-0 items-center justify-center rounded-full bg-surface text-4xl font-bold text-muted sm:size-60 ${overlap}`}
            >
              {initials}
            </div>
          )}
          <div className="flex min-w-0 flex-[1_1_16rem] flex-col gap-1.5">
            <h1 className="text-4xl font-bold tracking-tight sm:text-[2.75rem]">{settings.name}</h1>
            <p className="text-xl font-semibold text-accent-text">{settings.headline}</p>
            {badge && (
              <p className="mt-1.5 inline-flex max-w-full items-center gap-2 self-start rounded-full border border-accent px-3.5 py-1.5 text-sm font-semibold text-accent-text">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
                {badge}
              </p>
            )}
          </div>
        </div>
        {settings.bio && (
          <p className="max-w-3xl text-lg leading-relaxed text-body">{settings.bio}</p>
        )}
        {education && (
          <p className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-body">
            <span>
              <span className="font-semibold text-foreground">
                {education.degree}
                {education.field && ` ${education.field}`}
              </span>{" "}
              · {education.institution}
            </span>
            {education.gpa && (
              <span>
                <span className="font-semibold text-foreground">GPA</span> {education.gpa}
              </span>
            )}
            {education.endDate && (
              <span>
                <span className="font-semibold text-foreground">Graduating</span>{" "}
                {formatMonthYear(education.endDate)}
              </span>
            )}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2.5 pt-1.5">
          {settings.resumeUrl && <ResumeMenu url={settings.resumeUrl} labels={labels} />}
          {social.github && (
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className={iconLink}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1a3.6 3.6 0 0 1 .1 2.7 3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
              </svg>
            </a>
          )}
          {social.linkedin && (
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className={iconLink}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z" />
              </svg>
            </a>
          )}
          {social.email && <EmailMenu email={social.email} />}
        </div>
      </div>
      {/* Right column: decorative animation and city map. Hidden on narrow screens. */}
      {/* With a cover photo, the animation and map card sit a little closer together under the banner. */}
      <div
        className={`hidden min-w-0 flex-[0_1_300px] flex-col lg:ml-auto lg:flex ${coverImage ? "gap-8" : "gap-12"}`}
      >
        <PufAnimation
          href={settings.heroProjectSlug ? `/projects/${settings.heroProjectSlug}` : undefined}
        />
        {settings.location && (
          <LocationCard location={settings.location} point={settings.mapPoint} />
        )}
      </div>
    </section>
  );
}
