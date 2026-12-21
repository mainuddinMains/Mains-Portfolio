import { defineField, defineType } from "sanity";
import { httpUrlValidation } from "../fields";

/**
 * Short note on industry or research news. Drafts may be created by an automated
 * job, but only published notes reach the site, and publishing requires "My take".
 */
export const techNote = defineType({
  name: "techNote",
  title: "Tech note",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Headline",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "source",
      title: "Source",
      type: "string",
      description: "e.g. arXiv, Hacker News, Blog",
      validation: (r) => r.required(),
    }),
    defineField({ name: "date", title: "Date", type: "date", validation: (r) => r.required() }),
    defineField({
      name: "url",
      title: "Source link",
      type: "url",
      validation: httpUrlValidation,
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (r) => r.required().max(400),
    }),
    defineField({
      name: "take",
      title: "My take",
      type: "text",
      rows: 2,
      description: "One or two sentences in your own words. Required before publishing.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "aiAssisted",
      title: "Summary drafted with AI",
      type: "boolean",
      initialValue: true,
    }),
  ],
  orderings: [{ title: "Newest", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "source" } },
});
