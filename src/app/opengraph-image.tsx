import { ImageResponse } from "next/og";
import { getSiteSettings } from "@/lib/content";

/** The preview card shown when someone shares the site's link (LinkedIn, Slack, iMessage...). */
export const alt = "Portfolio preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GREEN = "#15803d";
const INK = "#0f172a";
const MUTED = "#475569";

/** A square JPEG crop from the Sanity CDN; link previews can't use WebP. */
function avatarSrc(url: string) {
  return `${url}${url.includes("?") ? "&" : "?"}w=360&h=360&fit=crop&fm=jpg`;
}

export default async function OpengraphImage() {
  const settings = await getSiteSettings();
  const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const initials = settings.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 64,
        padding: "0 96px",
        background: "#ffffff",
        borderTop: `16px solid ${GREEN}`,
      }}
    >
      {settings.avatar ? (
        <img
          src={avatarSrc(settings.avatar.url)}
          alt=""
          width={300}
          height={300}
          style={{ borderRadius: 150, objectFit: "cover", border: `8px solid ${GREEN}` }}
        />
      ) : (
        <div
          style={{
            width: 300,
            height: 300,
            borderRadius: 150,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f1f5f9",
            color: MUTED,
            fontSize: 110,
            fontWeight: 700,
          }}
        >
          {initials}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ fontSize: 72, fontWeight: 700, color: INK, lineHeight: 1.1 }}>
          {settings.name}
        </div>
        <div style={{ fontSize: 36, color: MUTED, marginTop: 20, lineHeight: 1.3 }}>
          {settings.headline}
        </div>
        {settings.openToWork?.enabled && (
          <div
            style={{
              display: "flex",
              marginTop: 32,
              fontSize: 28,
              color: GREEN,
              fontWeight: 600,
            }}
          >
            {settings.openToWork.text}
          </div>
        )}
        {site && <div style={{ fontSize: 28, color: GREEN, marginTop: 28 }}>{site}</div>}
      </div>
    </div>,
    size,
  );
}
