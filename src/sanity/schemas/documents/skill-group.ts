import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import { defineArrayMember, defineField, defineType } from "sanity";

/** One skill category (e.g. "AI / ML") listing each skill and how it was used. */
export const skillGroup = defineType({
  name: "skillGroup",
  title: "Skill group",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "skillGroup" }),
    defineField({
      name: "title",
      title: "Category",
      type: "string",
      description: 'e.g. "AI / ML", "Languages", "DevOps & tools"',
      validation: (r) => r.required(),
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      description: "Add a skill and one short line on how you used it. Drag to reorder.",
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          name: "skillItem",
          title: "Skill",
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Skill",
              type: "string",
              description: 'e.g. "PyTorch"',
              validation: (r) => r.required(),
            }),
            defineField({
              name: "usedFor",
              title: "How I used it",
              type: "string",
              description: 'Short, e.g. "Trained models to identify pathogens in BAIO".',
              validation: (r) => r.max(140).warning("Keep it to one short line."),
            }),
          ],
          preview: { select: { title: "name", subtitle: "usedFor" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title", skills: "skills" },
    prepare: ({ title, skills }: { title?: string; skills?: { name?: string }[] }) => ({
      title: title ?? "Untitled",
      subtitle: (skills ?? [])
        .map((s) => s.name)
        .filter(Boolean)
        .join(", "),
    }),
  },
});
