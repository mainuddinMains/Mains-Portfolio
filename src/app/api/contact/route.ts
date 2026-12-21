import { type NextRequest, NextResponse } from "next/server";
import { createRateLimiter, validateContact } from "@/lib/contact/validate";

/**
 * Contact form → email (Resend REST API). Configure RESEND_API_KEY and
 * CONTACT_TO_EMAIL; without them the endpoint answers 501 and the form
 * tells the visitor to copy the email address instead.
 */
const allow = createRateLimiter(5, 10 * 60 * 1000);

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return NextResponse.json({ message: "Messages are not set up yet." }, { status: 501 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(ip)) {
    return NextResponse.json(
      { message: "Too many messages. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const result = validateContact(body);
  if (!result.ok) {
    // Pretend success to bots so they don't retry.
    if (result.spam) return NextResponse.json({ sent: true });
    return NextResponse.json({ message: result.error }, { status: 400 });
  }

  const { name, email, subject, message, mode } = result.value;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio${mode === "references" ? " · references" : ""}] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
        html: `<p><strong>From:</strong> ${escape(name)} &lt;${escape(email)}&gt;</p><p>${escape(message).replace(/\n/g, "<br>")}</p>`,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    return NextResponse.json({ sent: true });
  } catch (error) {
    console.error("Contact email failed", error);
    return NextResponse.json(
      { message: "Sending failed. Please copy the email address instead." },
      { status: 502 },
    );
  }
}
