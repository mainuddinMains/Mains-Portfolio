"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type Mode = "message" | "references";
type Status = "idle" | "sending" | "sent" | "error";

const ContactContext = createContext<{ open: (mode?: Mode) => void } | null>(null);

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact must be used inside ContactProvider");
  return ctx;
}

const field =
  "min-h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-[15px] text-foreground";

/** Holds the on-page contact form so the header, hero and footer can all open it. */
export function ContactProvider({
  email,
  children,
}: {
  email?: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<Mode>("message");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const open = useCallback((next: Mode = "message") => {
    setMode(next);
    setStatus("idle");
    setError("");
    dialog.current?.showModal();
  }, []);

  useEffect(() => {
    const el = dialog.current;
    const onClick = (e: MouseEvent) => {
      if (e.target === el) el?.close();
    };
    el?.addEventListener("click", onClick);
    return () => el?.removeEventListener("click", onClick);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, mode }),
      });
      const json = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(json.message || "Sending failed.");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Sending failed.");
    }
  }

  const title = mode === "references" ? "Ask for references" : "Send me a message";

  return (
    <ContactContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialog}
        aria-label={title}
        className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-slate-900/60"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
          <h2 className="text-base font-semibold">{title}</h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close"
            className="flex size-10 items-center justify-center rounded-lg border border-border hover:bg-surface"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {status === "sent" ? (
          <div className="flex flex-col items-center gap-3 px-5 py-10 text-center">
            <span className="flex size-13 items-center justify-center rounded-full bg-accent text-on-accent">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg>
            </span>
            <p className="text-lg font-semibold">Message sent</p>
            <p className="text-body">Thanks for reaching out. I&apos;ll get back to you soon.</p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="min-h-11 rounded-lg border border-border px-5 font-medium hover:bg-surface"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4 px-5 py-5">
            <p className="text-sm text-muted">
              This goes straight to my inbox. I usually reply within a day or two.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-sm font-semibold">
                Your name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Jane Doe"
                  className={field}
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">
                Your email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@company.com"
                  className={field}
                />
              </label>
            </div>
            <label className="flex flex-col gap-1.5 text-sm font-semibold">
              Subject
              <input
                name="subject"
                placeholder={
                  mode === "references"
                    ? "Reference request: Role at Company"
                    : "Role: ML Engineer at Company"
                }
                className={field}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold">
              Message
              <textarea
                name="message"
                required
                minLength={10}
                rows={5}
                placeholder="Hi Mainuddin, ..."
                className={`${field} resize-y`}
              />
            </label>
            {/* Honeypot for bots; hidden from people and screen readers. */}
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            {status === "error" && (
              <p role="alert" className="text-sm text-bad">
                {error}
                {email && ` You can also email me at ${email}.`}
              </p>
            )}
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="min-h-11 rounded-lg border border-border px-5 font-medium hover:bg-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={status === "sending"}
                className="min-h-11 rounded-lg bg-accent px-5 font-semibold text-on-accent disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </ContactContext.Provider>
  );
}

export function ReferencesLink() {
  const { open } = useContact();
  return (
    <button
      type="button"
      onClick={() => open("references")}
      className="font-medium text-accent-text underline underline-offset-4"
    >
      Ask for references
    </button>
  );
}
