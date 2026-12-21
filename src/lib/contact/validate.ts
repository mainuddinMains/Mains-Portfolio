/** Contact form validation. Pure and shared by the API route and its tests. */

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** "references" when sent from the "Ask for references" link. */
  mode: "message" | "references";
}

export type ValidationResult =
  { ok: true; value: ContactMessage } | { ok: false; error: string; spam?: boolean };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export function validateContact(input: unknown): ValidationResult {
  if (!input || typeof input !== "object") return { ok: false, error: "Invalid request." };
  const raw = input as Record<string, unknown>;

  // Honeypot: real visitors never see or fill this field.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return { ok: false, error: "Invalid request.", spam: true };
  }

  const name = text(raw.name, 100);
  const email = text(raw.email, 200);
  const subject = text(raw.subject, 150);
  const message = text(raw.message, 5000);
  const mode = raw.mode === "references" ? "references" : "message";

  if (!name) return { ok: false, error: "Please add your name." };
  if (!EMAIL.test(email)) return { ok: false, error: "Please add a valid email address." };
  if (message.length < 10) return { ok: false, error: "Please write a slightly longer message." };

  return {
    ok: true,
    value: {
      name,
      email,
      subject:
        subject || (mode === "references" ? "Reference request" : "Message from your portfolio"),
      message,
      mode,
    },
  };
}

/** Simple fixed-window limiter per key (best effort on serverless; resets on cold start). */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, { count: number; start: number }>();
  return function allow(key: string, now = Date.now()): boolean {
    const entry = hits.get(key);
    if (!entry || now - entry.start > windowMs) {
      hits.set(key, { count: 1, start: now });
      return true;
    }
    entry.count += 1;
    return entry.count <= limit;
  };
}
