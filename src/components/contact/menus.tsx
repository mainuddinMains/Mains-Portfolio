"use client";

import { useEffect, useRef, useState } from "react";
import type { ActionLabels } from "@/domain/content";
import { useContact } from "./contact-provider";

/** Closes a popover menu on outside click or Escape. */
function usePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return { open, setOpen, ref };
}

const menuBox =
  "absolute top-[calc(100%+6px)] left-0 z-30 flex min-w-56 flex-col rounded-xl border border-border bg-card p-1.5 shadow-xl";
const menuItem =
  "flex min-h-11 items-center gap-2.5 rounded-md px-3 text-left text-[15px] font-medium text-foreground hover:bg-surface";

export function ResumeMenu({ url, labels }: { url: string; labels: ActionLabels }) {
  const { open, setOpen, ref } = usePopover();
  const viewer = useRef<HTMLDialogElement>(null);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 font-semibold text-on-accent hover:opacity-90"
      >
        {labels.resume}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div role="menu" className={menuBox}>
          <button
            type="button"
            role="menuitem"
            className={menuItem}
            onClick={() => {
              setOpen(false);
              viewer.current?.showModal();
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-accent"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {labels.viewResume}
          </button>
          <a
            role="menuitem"
            href={url}
            download
            className={menuItem}
            onClick={() => setOpen(false)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-accent"
            >
              <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
            </svg>
            {labels.downloadResume}
          </a>
        </div>
      )}
      <dialog
        ref={viewer}
        aria-label="Résumé"
        className="m-auto h-[85vh] w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-slate-900/60"
        onClick={(e) => e.target === viewer.current && viewer.current?.close()}
      >
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
            <h2 className="font-semibold">Résumé</h2>
            <div className="flex flex-wrap gap-2">
              <a
                href={url}
                download
                className="min-h-10 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
              >
                {labels.downloadResume}
              </a>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-10 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-surface"
              >
                Open in new tab ↗
              </a>
              <button
                type="button"
                onClick={() => viewer.current?.close()}
                aria-label="Close résumé"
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
          </div>
          <iframe src={url} title="Résumé PDF" className="w-full flex-1 bg-surface" />
        </div>
      </dialog>
    </div>
  );
}

export function EmailMenu({ email }: { email: string }) {
  const { open, setOpen, ref } = usePopover();
  const [copied, setCopied] = useState(false);
  const contact = useContact();
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setCopied(false);
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Email me"
        title="Email me"
        className="flex size-11 items-center justify-center rounded-lg border border-border text-foreground hover:bg-surface"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      </button>
      {open && (
        <div role="menu" className={`${menuBox} min-w-60`}>
          <p className="px-3 pt-1 pb-1.5 text-sm text-muted">{email}</p>
          <button
            type="button"
            role="menuitem"
            className={menuItem}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(email);
              } catch {
                // Clipboard can be blocked; the address is visible above.
              }
              setCopied(true);
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-accent"
            >
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
            <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
          </button>
          <button
            type="button"
            role="menuitem"
            className={menuItem}
            onClick={() => {
              setOpen(false);
              contact.open("message");
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-accent"
            >
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
            </svg>
            Send a message
          </button>
        </div>
      )}
    </div>
  );
}
