import { ImageResponse } from "next/og";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { quizResults } from "@/db/schema";
import { TypeCode } from "@/lib/types";
import { getTypeProfile } from "@/lib/type-profiles";

export const runtime = "edge";
export const alt = "창업가 유형 결과";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TYPE_COLORS: Record<TypeCode, string> = {
  VIS: "#7c3aed",
  ARC: "#2563eb",
  HUS: "#dc2626",
  ANA: "#0891b2",
  MAK: "#ea580c",
  IMP: "#16a34a",
  OPR: "#4b5563",
  CON: "#9333ea",
  INV: "#ca8a04",
  GRO: "#0d9488",
};

export default async function OGImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const results = await db
    .select()
    .from(quizResults)
    .where(eq(quizResults.id, id))
    .limit(1);

  if (results.length === 0) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#050a18",
            fontSize: 32,
            color: "#546584",
          }}
        >
          결과를 찾을 수 없습니다
        </div>
      ),
      { ...size }
    );
  }

  const result = results[0];
  const profile = getTypeProfile(result.primaryType as TypeCode);
  const brandColor = TYPE_COLORS[result.primaryType as TypeCode] || "#7c3aed";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#050a18",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Diagonal stripe pattern overlay for texture */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.04,
            display: "flex",
            background:
              "repeating-linear-gradient(45deg, white 0px, white 1px, transparent 1px, transparent 24px)",
          }}
        />

        {/* Brand color gradient accent - large orb top-right */}
        <div
          style={{
            position: "absolute",
            top: "-80px",
            right: "-60px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${brandColor}30 0%, ${brandColor}10 40%, transparent 70%)`,
            display: "flex",
          }}
        />

        {/* Secondary orb bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            left: "-80px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${brandColor}18 0%, transparent 70%)`,
            display: "flex",
          }}
        />

        {/* Horizontal accent line */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: "1px",
            background: `linear-gradient(90deg, transparent 5%, ${brandColor}22 30%, ${brandColor}44 50%, ${brandColor}22 70%, transparent 95%)`,
            display: "flex",
          }}
        />

        {/* Fine dot grid */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.03,
            display: "flex",
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            zIndex: 1,
            padding: "0 60px",
          }}
        >
          {/* Emoji */}
          <div style={{ fontSize: 96, display: "flex", marginBottom: 8 }}>
            {profile.emoji}
          </div>

          {/* Korean type name */}
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: "#e8edf8",
              display: "flex",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {profile.nameKo}
          </div>

          {/* English name */}
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: brandColor,
              display: "flex",
              letterSpacing: "0.06em",
              textTransform: "uppercase" as const,
              marginTop: 4,
            }}
          >
            {profile.nameEn}
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: 22,
              color: "#94a3b8",
              display: "flex",
              marginTop: 20,
              fontStyle: "italic",
            }}
          >
            &ldquo;{profile.tagline}&rdquo;
          </div>
        </div>

        {/* Footer: quiz prompt */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 18,
            color: "#64748b",
          }}
        >
          <span>당신은 어떤 창업가 형인가요?</span>
        </div>

        {/* CREAI+IT branding in corner */}
        <div
          style={{
            position: "absolute",
            top: 32,
            right: 40,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            background: "rgba(37, 99, 235, 0.08)",
            border: "1px solid rgba(37, 99, 235, 0.15)",
            borderRadius: 100,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#2563eb",
              display: "flex",
            }}
          />
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: "#3b82f6",
              letterSpacing: "0.06em",
            }}
          >
            CREAI+IT
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
