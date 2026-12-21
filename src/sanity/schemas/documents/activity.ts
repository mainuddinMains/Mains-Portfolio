import { defineField, defineType } from "sanity";
import { httpUrlValidation } from "../fields";

/** Short LinkedIn-style post: workshops, meetups, events. */
export const activity = defineType({
  name: "activity",
  title: "Activity",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "kind",
      title: "Type",
      type: "string",
      initialValue: "meetup",
      options: {
        list: [
          { title: "Workshop", value: "workshop" },
          { title: "Tech meetup", value: "meetup" },
          { title: "Conference", value: "conference" },
          { title: "Demo", value: "demo" },
          { title: "Community", value: "community" },
          { title: "Other", value: "other" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      description: "Future dates show as Upcoming, past dates as Past.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "location", title: "Place", type: "string" }),
    defineField({
      name: "post",
      title: "Post",
      type: "text",
      rows: 4,
      description: "A few lines, like a LinkedIn post.",
      validation: (r) => r.required().max(600),
    }),
    defineField({ name: "image", title: "Photo (optional)", type: "accessibleImage" }),
    defineField({
      name: "link",
      title: "Link to the full post (optional)",
      type: "url",
      validation: httpUrlValidation,
    }),
  ],
  orderings: [{ title: "Newest", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "image" } },
});
