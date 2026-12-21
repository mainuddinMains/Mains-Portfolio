import { describe, expect, it } from "vitest";
import { createRateLimiter, validateContact } from "./validate";

const good = {
  name: "Jane Doe",
  email: "jane@company.com",
  subject: "Role",
  message: "Hello, I would like to talk about a role.",
};

describe("validateContact", () => {
  it("accepts a complete message and trims fields", () => {
    const result = validateContact({ ...good, name: "  Jane Doe  " });
    expect(result).toEqual({ ok: true, value: { ...good, mode: "message" } });
  });

  it("rejects a bad email or a very short message", () => {
    expect(validateContact({ ...good, email: "nope" }).ok).toBe(false);
    expect(validateContact({ ...good, message: "hi" }).ok).toBe(false);
    expect(validateContact({ ...good, name: "" }).ok).toBe(false);
  });

  it("flags the honeypot field as spam", () => {
    expect(validateContact({ ...good, website: "http://spam" })).toMatchObject({
      ok: false,
      spam: true,
    });
  });

  it("fills a default subject for reference requests", () => {
    const result = validateContact({ ...good, subject: "", mode: "references" });
    expect(result.ok && result.value.subject).toBe("Reference request");
  });

  it("rejects non-object input", () => {
    expect(validateContact(null).ok).toBe(false);
    expect(validateContact("text").ok).toBe(false);
  });
});

describe("createRateLimiter", () => {
  it("allows up to the limit in a window, then resets", () => {
    const allow = createRateLimiter(2, 1000);
    expect(allow("a", 0)).toBe(true);
    expect(allow("a", 10)).toBe(true);
    expect(allow("a", 20)).toBe(false);
    expect(allow("b", 20)).toBe(true);
    expect(allow("a", 2000)).toBe(true);
  });
});
