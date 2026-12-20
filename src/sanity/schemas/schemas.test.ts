import { describe, expect, it } from "vitest";
import { CONTENT_TYPES } from "@/lib/content/tags";
import { schemaTypes, singletonTypes } from "./index";

describe("Sanity schemas", () => {
  const names = schemaTypes.map((t) => t.name);

  it("defines a document type for every content type", () => {
    for (const type of CONTENT_TYPES) expect(names).toContain(type);
  });

  it("has unique type names", () => {
    expect(new Set(names).size).toBe(names.length);
  });

  it("supports galleries and multiple videos on conferences", () => {
    const conference = schemaTypes.find((t) => t.name === "conference") as unknown as {
      fields: { name: string; type: string; of?: { type: string }[] }[];
    };
    const gallery = conference.fields.find((f) => f.name === "gallery");
    const videos = conference.fields.find((f) => f.name === "videos");
    expect(gallery?.of?.[0].type).toBe("galleryImage");
    expect(videos?.of?.[0].type).toBe("youtubeVideo");
  });

  type Field = { name: string; type: string; of?: { type: string }[] };
  const fieldsOf = (name: string) =>
    (schemaTypes.find((t) => t.name === name) as unknown as { fields: Field[] }).fields;

  it.each(["project", "conference"])(
    "%s supports a description, cover, captioned gallery and multiple videos",
    (name) => {
      const fields = fieldsOf(name);
      const field = (n: string) => fields.find((f) => f.name === n);
      expect(field("summary")?.type).toBe("text");
      expect(field("body")?.type).toBe("richText");
      expect(field("coverImage")?.type).toBe("accessibleImage");
      expect(field("gallery")?.of?.[0].type).toBe("galleryImage");
      expect(field("videos")).toMatchObject({ type: "array", of: [{ type: "youtubeVideo" }] });
    },
  );

  it("gallery images have alt text and a caption", () => {
    expect(fieldsOf("galleryImage").map((f) => f.name)).toEqual(["alt", "caption"]);
  });

  // Sanity opens a document on its default group and shows fields without a
  // group only under "All fields", so an ungrouped field makes the default tab
  // render an empty form.
  it("assigns every field of a grouped document to a declared group", () => {
    type GroupedType = {
      name: string;
      groups?: { name: string }[];
      fields?: { name: string; group?: string | string[] }[];
    };
    const problems = (schemaTypes as unknown as GroupedType[]).flatMap((type) => {
      if (!type.groups?.length) return [];
      const declared = new Set(type.groups.map((g) => g.name));
      return (type.fields ?? [])
        .filter((f) => {
          const groups = f.group === undefined ? [] : [f.group].flat();
          return groups.length === 0 || groups.some((g) => !declared.has(g));
        })
        .map((f) => `${type.name}.${f.name}`);
    });
    expect(problems).toEqual([]);
  });

  it("treats site settings as a singleton", () => {
    expect(singletonTypes.has("siteSettings")).toBe(true);
  });
});
