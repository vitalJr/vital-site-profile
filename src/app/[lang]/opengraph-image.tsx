import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { hasLocale, defaultLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const alt = `${profile.name} — Software Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Social preview card, generated per language at build time.
export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(hasLocale(lang) ? lang : defaultLocale);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "radial-gradient(900px circle at 85% 10%, rgba(212,255,58,0.18), transparent 60%), #07080a",
        color: "#ececef",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: 16,
            background: "#d4ff3a",
            color: "#0a0b07",
            fontSize: 26,
            fontWeight: 800,
          }}
        >
          VC
        </div>
        <div style={{ fontSize: 26, color: "#b4b7bf" }}>{profile.location}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: "#d4ff3a", marginTop: 18 }}>{t.profile.role}</div>
      </div>
      <div style={{ fontSize: 28, color: "#b4b7bf" }}>{t.meta.ogTagline}</div>
    </div>,
    size,
  );
}
