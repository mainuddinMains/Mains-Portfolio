import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import { defineField, defineType } from "sanity";
import {
  contentGroups,
  httpUrlValidation,
  coverImageField,
  endDateField,
  featuredField,
  galleryField,
  linksField,
  orderField,
  slugField,
  startDateField,
  tagListField,
  videosField,
  withDefaultGroup,
} from "../fields";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: contentGroups,
  fields: withDefaultGroup([
    // Hidden rank used by the drag-to-reorder list in Studio.
    orderRankField({ type: "project" }),
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    slugField(),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      description: "Optional. Aim for 300 characters or fewer so it reads well on the cards.",
      // Optional, with a gentle reminder past 300 characters; publishing is never blocked.
      validation: (r) =>
        r.max(300).warning("Over 300 characters. Shorter summaries read better on the cards."),
    }),
    defineField({
      name: "role",
      title: "My part",
      type: "text",
      rows: 2,
      description: "What you personally built or led.",
    }),
    defineField({
      name: "result",
      title: "Result",
      type: "string",
      description: "The outcome, ideally with a number (e.g. cut processing time by 40%).",
    }),
    defineField({
      name: "focus",
      title: "Focus",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Software engineering", value: "swe" },
          { title: "AI / ML", value: "ai" },
          { title: "Research software", value: "rse" },
        ],
      },
      description: "Used by the homepage filter buttons.",
    }),
    defineField({ name: "body", title: "Details", type: "richText" }),
    tagListField("techStack", "Tech stack"),
    defineField({
      name: "liveDemoUrl",
      title: "Live demo URL",
      type: "url",
      validation: httpUrlValidation,
    }),
    defineField({
      name: "codeUrl",
      title: "Code (GitHub) URL",
      type: "url",
      validation: httpUrlValidation,
    }),
    linksField,
    startDateField(),
    endDateField(),
    featuredField,
    orderField,
    coverImageField,
    defineField({
      name: "coverAnimation",
      title: "Cover animation (MP4)",
      type: "file",
      group: "media",
      options: { accept: "video/mp4" },
      description:
        "Optional 5–10 second silent clip. Plays on a loop on the card when there is no YouTube video.",
    }),
    galleryField,
    videosField,
  ]),
  orderings: [
    orderRankOrdering,
    { title: "Newest", name: "startDesc", by: [{ field: "startDate", direction: "desc" }] },
    { title: "Manual order", name: "order", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: { select: { title: "title", subtitle: "summary", media: "coverImage" } },
});
