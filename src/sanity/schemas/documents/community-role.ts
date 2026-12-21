import { defineField, defineType } from "sanity";
import { endDateField, orderField, startDateField } from "../fields";

export const communityRole = defineType({
  name: "communityRole",
  title: "Community role",
  type: "document",
  fields: [
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description: "e.g. Tech Lead, Volunteer, Mentor",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "organization",
      title: "Group or organization",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "kind",
      title: "Category",
      type: "string",
      description: "Short label shown above the role, e.g. Open source, Research software",
    }),
    startDateField(),
    endDateField(),
    defineField({ name: "summary", title: "What you do", type: "text", rows: 3 }),
    defineField({
      name: "impact",
      title: "Impact",
      type: "string",
      description: "e.g. 12 events run, 40 students mentored",
    }),
    orderField,
  ],
  preview: { select: { title: "role", subtitle: "organization" } },
});
