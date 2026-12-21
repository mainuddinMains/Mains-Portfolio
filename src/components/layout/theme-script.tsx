"use client";

/** Applies a theme the visitor picked earlier before first paint, so there is no flash. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

/**
 * Inline script that runs from the server HTML before the page paints.
 * On the client it is marked as plain text: the browser already ran it, and React 19 warns
 * about script tags it renders itself.
 */
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? undefined : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeScript }}
    />
  );
}
