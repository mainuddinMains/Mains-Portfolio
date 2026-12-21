import { defineField, defineType } from "sanity";
import { httpUrlValidation } from "../fields";

/** Singleton document (fixed id "siteSettings"), see structure.ts. */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "profile", title: "Profile", default: true },
    { name: "social", title: "Social" },
    { name: "buttons", title: "Button labels" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Full name",
      type: "string",
      group: "profile",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      group: "profile",
      description: "Short tagline shown on the homepage.",
    }),
    defineField({ name: "bio", title: "Short bio", type: "text", rows: 4, group: "profile" }),
    defineField({
      name: "openToWork",
      title: "Open to work badge",
      type: "object",
      group: "profile",
      fields: [
        defineField({
          name: "enabled",
          title: "Show the badge",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "text",
          title: "Badge text",
          type: "string",
          initialValue: "Open to internships & full-time roles · from June 2027",
        }),
      ],
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      group: "profile",
      description: "City only, e.g. St. Louis, Missouri, United States. Shown on the map card.",
    }),
    defineField({
      name: "mapPoint",
      title: "Map position",
      type: "object",
      group: "profile",
      description: "Rough coordinates of your city for the map (look them up on any map site).",
      fields: [
        defineField({ name: "lat", title: "Latitude", type: "number" }),
        defineField({ name: "lng", title: "Longitude", type: "number" }),
      ],
    }),
    defineField({
      name: "heroProject",
      title: "Project the header animation links to",
      type: "reference",
      to: [{ type: "project" }],
      group: "profile",
    }),
    defineField({ name: "avatar", title: "Avatar", type: "accessibleImage", group: "profile" }),
    defineField({
      name: "coverImage",
      title: "Cover photo (optional)",
      type: "accessibleImage",
      group: "profile",
      description:
        "A wide image shown as a thin banner across the top of the homepage, above your name. Leave empty to hide it.",
    }),
    defineField({ name: "resume", title: "Résumé (PDF)", type: "file", group: "profile" }),
    defineField({
      name: "social",
      title: "Social links",
      type: "object",
      group: "social",
      fields: [
        defineField({
          name: "github",
          title: "GitHub",
          type: "url",
          validation: httpUrlValidation,
        }),
        defineField({
          name: "linkedin",
          title: "LinkedIn",
          type: "url",
          validation: httpUrlValidation,
        }),
        defineField({
          name: "scholar",
          title: "Google Scholar",
          type: "url",
          validation: httpUrlValidation,
        }),
        defineField({
          name: "twitter",
          title: "X / Twitter",
          type: "url",
          validation: httpUrlValidation,
        }),
        defineField({ name: "email", title: "Email", type: "email" }),
      ],
    }),
    defineField({
      name: "labels",
      title: "Button labels",
      type: "object",
      group: "buttons",
      description: "Leave a field empty to use the default label.",
      fields: [
        ["liveDemo", "Live demo"],
        ["caseStudy", "Case study"],
        ["code", "Code"],
        ["watchOnYouTube", "Watch on YouTube"],
        ["resume", "Résumé"],
        ["viewResume", "View résumé"],
        ["downloadResume", "Download PDF"],
      ].map(([name, label]) =>
        defineField({ name, title: label, type: "string", placeholder: label }),
      ),
    }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string", group: "seo" }),
    defineField({
      name: "seoDescription",
      title: "SEO description",
      type: "text",
      rows: 2,
      group: "seo",
      validation: (r) => r.max(160),
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
