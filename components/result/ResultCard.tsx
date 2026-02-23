"use client";

import { useState } from "react";
import { TypeCode, DimensionScores } from "@/lib/types";
import { getTypeProfile } from "@/lib/type-profiles";
import { CTA_CONFIG } from "@/lib/cta";
import RadarChart from "./RadarChart";
import TypeIcon from "@/components/icons/TypeIcon";
import SectionIcon from "@/components/icons/SectionIcon";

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

interface ResultCardProps {
  primaryType: TypeCode;
  secondaryType: TypeCode;
  confidence: number;
  description: string;
  strengths: string[];
  weaknesses: string[];
  recommendedActions: string[];
  bestCoffounderType: TypeCode;
  bestCoffounderReason: string;
  scores: DimensionScores;
  shareUrl: string;
}

export default function ResultCard({
  primaryType,
  secondaryType,
  confidence,
  description,
  strengths,
  weaknesses,
  recommendedActions,
  bestCoffounderType,
  bestCoffounderReason,
  scores,
  shareUrl,
}: ResultCardProps) {
  const primary = getTypeProfile(primaryType);
  const secondary = getTypeProfile(secondaryType);
  const cofounder = getTypeProfile(bestCoffounderType);
  const typeColor = TYPE_COLORS[primaryType];
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const input = document.createElement("input");
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <style>{`
        @keyframes result-fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes result-scale-in {
          from { opacity: 0; transform: scale(0.88); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes hero-icon-drop {
          0% { opacity: 0; transform: translateY(-40px) scale(0.5); }
          60% { transform: translateY(4px) scale(1.08); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes confidence-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.4); }
          50% { box-shadow: 0 0 0 8px rgba(37, 99, 235, 0); }
        }
        @keyframes shimmer-sweep {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes glow-breathe {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
        @keyframes float-particle {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(8px, -12px) scale(1.1); }
          50% { transform: translate(-4px, -20px) scale(0.9); }
          75% { transform: translate(-10px, -8px) scale(1.05); }
        }
        @keyframes cta-glow {
          0%, 100% { box-shadow: 0 4px 20px rgba(37, 99, 235, 0.3); }
          50% { box-shadow: 0 8px 40px rgba(37, 99, 235, 0.5); }
        }
        .result-section {
          animation: result-fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .result-section:nth-child(1) { animation-delay: 0.1s; }
        .result-section:nth-child(2) { animation-delay: 0.2s; }
        .result-section:nth-child(3) { animation-delay: 0.3s; }
        .result-section:nth-child(4) { animation-delay: 0.4s; }
        .result-section:nth-child(5) { animation-delay: 0.5s; }
        .result-section:nth-child(6) { animation-delay: 0.6s; }
        .result-section:nth-child(7) { animation-delay: 0.7s; }
        .result-section:nth-child(8) { animation-delay: 0.8s; }
        .result-section:nth-child(9) { animation-delay: 0.9s; }
        .result-section:nth-child(10) { animation-delay: 1.0s; }
        .result-section:nth-child(11) { animation-delay: 1.1s; }
        .glass-card {
          background: rgba(11, 22, 50, 0.72);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(59, 130, 246, 0.08);
          border-radius: 20px;
          padding: 28px 24px;
          position: relative;
          overflow: hidden;
        }
        .glass-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.12), transparent);
        }
      `}</style>

      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {/* ============================================= */}
        {/* 1. HERO SECTION                               */}
        {/* ============================================= */}
        <div
          className="result-section"
          style={{
            position: "relative",
            textAlign: "center",
            padding: "48px 28px 40px",
            background: `linear-gradient(170deg, rgba(11, 22, 50, 0.85) 0%, rgba(5, 10, 24, 0.95) 100%)`,
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(59, 130, 246, 0.08)",
            borderRadius: "24px",
            overflow: "hidden",
          }}
        >
          {/* Decorative type-colored orb behind emoji */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              background: `radial-gradient(circle, ${typeColor}33 0%, transparent 70%)`,
              animation: "glow-breathe 4s ease-in-out infinite",
              pointerEvents: "none",
            }}
          />

          {/* Floating particles */}
          {[0, 1, 2].map((i) => (
            <div
              key={`particle-${i}`}
              style={{
                position: "absolute",
                top: `${30 + i * 20}%`,
                left: `${20 + i * 25}%`,
                width: `${4 + i * 2}px`,
                height: `${4 + i * 2}px`,
                borderRadius: "50%",
                background: i === 1 ? "rgba(56, 189, 248, 0.3)" : `${typeColor}44`,
                animation: `float-particle ${5 + i * 2}s ease-in-out ${i * 0.8}s infinite`,
                pointerEvents: "none",
              }}
            />
          ))}

          {/* Top edge glow line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "10%",
              right: "10%",
              height: "1px",
              background: `linear-gradient(90deg, transparent, ${typeColor}66, transparent)`,
            }}
          />

          {/* Type Icon */}
          <div
            style={{
              marginBottom: "20px",
              animation: "hero-icon-drop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both",
              position: "relative",
              zIndex: 1,
            }}
          >
            <TypeIcon code={primaryType} size={80} />
          </div>

          {/* Type name (Korean - large) */}
          <h1
            style={{
              fontSize: "36px",
              fontWeight: 900,
              color: "#e8edf8",
              letterSpacing: "-0.03em",
              lineHeight: 1.2,
              marginBottom: "6px",
              position: "relative",
              zIndex: 1,
            }}
          >
            {primary.nameKo}
          </h1>

          {/* Type name (English - smaller) */}
          <p
            style={{
              fontSize: "16px",
              fontWeight: 600,
              color: typeColor,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              marginBottom: "16px",
              position: "relative",
              zIndex: 1,
            }}
          >
            {primary.nameEn}
          </p>

          {/* Tagline in quotes */}
          <p
            style={{
              fontSize: "15px",
              color: "#8b9dc2",
              fontStyle: "italic",
              lineHeight: 1.6,
              maxWidth: "360px",
              margin: "0 auto 24px",
              position: "relative",
              zIndex: 1,
            }}
          >
            &ldquo;{primary.tagline}&rdquo;
          </p>

          {/* Confidence badge with pulsing glow */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 20px",
              background: "rgba(37, 99, 235, 0.1)",
              border: "1px solid rgba(37, 99, 235, 0.25)",
              borderRadius: "100px",
              animation: "confidence-pulse 2.5s ease-in-out infinite",
              position: "relative",
              zIndex: 1,
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#2563eb",
                boxShadow: "0 0 10px rgba(37, 99, 235, 0.6)",
              }}
            />
            <span
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "#3b82f6",
                letterSpacing: "0.02em",
              }}
            >
              일치도 {Math.round(confidence * 100)}%
            </span>
          </div>
        </div>

        {/* ============================================= */}
        {/* 2. DESCRIPTION                                */}
        {/* ============================================= */}
        <div className="result-section glass-card">
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.8,
              color: "#b0bee0",
              letterSpacing: "-0.01em",
            }}
          >
            {description}
          </p>
        </div>

        {/* ============================================= */}
        {/* 3. RADAR CHART                                */}
        {/* ============================================= */}
        <div className="result-section glass-card">
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#e8edf8",
              textAlign: "center",
              marginBottom: "8px",
              letterSpacing: "-0.02em",
            }}
          >
            5차원 분석
          </h2>
          <p
            style={{
              fontSize: "12px",
              color: "#546584",
              textAlign: "center",
              marginBottom: "20px",
            }}
          >
            각 축은 창업가로서의 성향 분포를 나타냅니다
          </p>
          <RadarChart scores={scores} />
        </div>

        {/* ============================================= */}
        {/* 4. CREAI+IT CTA                               */}
        {/* ============================================= */}
        <div
          className="result-section"
          style={{
            position: "relative",
            padding: "36px 28px",
            background: "linear-gradient(160deg, rgba(11, 22, 50, 0.85) 0%, rgba(5, 10, 24, 0.95) 100%)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(37, 99, 235, 0.12)",
            borderRadius: "20px",
            overflow: "hidden",
            textAlign: "center",
          }}
        >
          {/* Background orbs */}
          <div
            style={{
              position: "absolute",
              top: "-50px",
              right: "-40px",
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)",
              animation: "glow-breathe 5s ease-in-out infinite",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-40px",
              left: "-30px",
              width: "140px",
              height: "140px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%)",
              animation: "glow-breathe 6s ease-in-out 1s infinite",
              pointerEvents: "none",
            }}
          />

          {/* Top accent line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "20%",
              right: "20%",
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.4), transparent)",
            }}
          />

          {/* Brand badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 14px",
              background: "linear-gradient(135deg, rgba(37,99,235,0.12), rgba(56,189,248,0.06))",
              border: "1px solid rgba(37,99,235,0.2)",
              borderRadius: "100px",
              marginBottom: "20px",
              position: "relative",
              zIndex: 1,
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#2563eb",
                boxShadow: "0 0 8px rgba(37,99,235,0.6)",
              }}
            />
            <span
              style={{
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: "#3b82f6",
              }}
            >
              {CTA_CONFIG.brandName}
            </span>
          </div>

          <h3
            style={{
              fontSize: "20px",
              fontWeight: 800,
              color: "#e8edf8",
              lineHeight: 1.4,
              letterSpacing: "-0.02em",
              marginBottom: "12px",
              position: "relative",
              zIndex: 1,
            }}
          >
            {CTA_CONFIG.brandName}과 함께
            <br />
            아이디어를 현실로 만들어보세요
          </h3>

          <p
            style={{
              fontSize: "14px",
              color: "#8b9dc2",
              lineHeight: 1.6,
              marginBottom: "28px",
              position: "relative",
              zIndex: 1,
            }}
          >
            {CTA_CONFIG.tagline}
          </p>

          <a
            href={CTA_CONFIG.landingUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              width: "100%",
              padding: "16px 32px",
              background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
              color: "#fff",
              fontSize: "16px",
              fontWeight: 700,
              borderRadius: "14px",
              textDecoration: "none",
              animation: "cta-glow 3s ease-in-out infinite",
              position: "relative",
              zIndex: 1,
              letterSpacing: "-0.01em",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {CTA_CONFIG.brandName} 알아보기
            <span style={{ fontSize: "18px" }}>&rarr;</span>
          </a>
        </div>

        {/* ============================================= */}
        {/* 5. STRENGTHS (blue accent)                    */}
        {/* ============================================= */}
        <div className="result-section glass-card">
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#e8edf8",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              letterSpacing: "-0.02em",
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                background: "rgba(37, 99, 235, 0.15)",
                border: "1px solid rgba(37, 99, 235, 0.25)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <SectionIcon name="bolt" size={16} />
            </span>
            강점
          </h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
            {strengths.map((s, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "#b0bee0",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#2563eb",
                    boxShadow: "0 0 8px rgba(37, 99, 235, 0.4)",
                    marginTop: "8px",
                    flexShrink: 0,
                  }}
                />
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* ============================================= */}
        {/* 5. GROWTH POINTS (sky blue accent)            */}
        {/* ============================================= */}
        <div className="result-section glass-card">
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#e8edf8",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              letterSpacing: "-0.02em",
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                background: "rgba(56, 189, 248, 0.15)",
                border: "1px solid rgba(56, 189, 248, 0.25)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <SectionIcon name="sprout" size={16} />
            </span>
            성장 포인트
          </h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
            {weaknesses.map((w, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "#b0bee0",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#38bdf8",
                    boxShadow: "0 0 8px rgba(56, 189, 248, 0.4)",
                    marginTop: "8px",
                    flexShrink: 0,
                  }}
                />
                {w}
              </li>
            ))}
          </ul>
        </div>

        {/* ============================================= */}
        {/* 6. RECOMMENDED ACTIONS                        */}
        {/* ============================================= */}
        <div className="result-section glass-card">
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#e8edf8",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              letterSpacing: "-0.02em",
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, rgba(37, 99, 235, 0.15), rgba(56, 189, 248, 0.1))",
                border: "1px solid rgba(37, 99, 235, 0.2)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <SectionIcon name="rocket" size={16} />
            </span>
            추천 행동
          </h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
            {recommendedActions.map((a, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "14px",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "#b0bee0",
                }}
              >
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "8px",
                    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: 800,
                    color: "#fff",
                    flexShrink: 0,
                    marginTop: "2px",
                    boxShadow: "0 2px 8px rgba(37, 99, 235, 0.25)",
                  }}
                >
                  {i + 1}
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>

        {/* ============================================= */}
        {/* 7. BEST CO-FOUNDER MATCH                      */}
        {/* ============================================= */}
        <div
          className="result-section"
          style={{
            position: "relative",
            padding: "28px 24px",
            background: `linear-gradient(145deg, rgba(11, 22, 50, 0.8), rgba(5, 10, 24, 0.9))`,
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: `1px solid ${TYPE_COLORS[bestCoffounderType]}33`,
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          {/* Accent glow */}
          <div
            style={{
              position: "absolute",
              top: "-30px",
              right: "-30px",
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: `radial-gradient(circle, ${TYPE_COLORS[bestCoffounderType]}22 0%, transparent 70%)`,
              pointerEvents: "none",
            }}
          />
          {/* Top edge glow */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "15%",
              right: "15%",
              height: "1px",
              background: `linear-gradient(90deg, transparent, ${TYPE_COLORS[bestCoffounderType]}55, transparent)`,
            }}
          />

          <h2
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#e8edf8",
              marginBottom: "18px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              letterSpacing: "-0.02em",
              position: "relative",
              zIndex: 1,
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                background: `${TYPE_COLORS[bestCoffounderType]}20`,
                border: `1px solid ${TYPE_COLORS[bestCoffounderType]}40`,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <SectionIcon name="handshake" size={16} />
            </span>
            최고의 공동창업자
          </h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "14px",
              position: "relative",
              zIndex: 1,
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: `${TYPE_COLORS[bestCoffounderType]}15`,
                border: `1px solid ${TYPE_COLORS[bestCoffounderType]}30`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <TypeIcon code={bestCoffounderType} size={32} />
            </div>
            <div>
              <p
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#e8edf8",
                  letterSpacing: "-0.02em",
                }}
              >
                {cofounder.nameKo}
              </p>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: TYPE_COLORS[bestCoffounderType],
                  letterSpacing: "0.02em",
                }}
              >
                {cofounder.nameEn}
              </p>
            </div>
          </div>

          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#8b9dc2",
              position: "relative",
              zIndex: 1,
              paddingLeft: "4px",
            }}
          >
            {bestCoffounderReason}
          </p>
        </div>

        {/* ============================================= */}
        {/* 8. SECONDARY TYPE                             */}
        {/* ============================================= */}
        <div className="result-section glass-card">
          <h2
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "#546584",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "14px",
            }}
          >
            2순위 유형
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: `${TYPE_COLORS[secondaryType]}12`,
                border: `1px solid ${TYPE_COLORS[secondaryType]}25`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <TypeIcon code={secondaryType} size={28} />
            </div>
            <div>
              <p
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#d0d9f0",
                  letterSpacing: "-0.01em",
                }}
              >
                {secondary.nameKo}
              </p>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  color: TYPE_COLORS[secondaryType],
                  letterSpacing: "0.02em",
                }}
              >
                {secondary.nameEn}
              </p>
            </div>
          </div>
        </div>

        {/* ============================================= */}
        {/* 9. REPRESENTATIVE ENTREPRENEURS               */}
        {/* ============================================= */}
        <div className="result-section glass-card">
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#e8edf8",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              letterSpacing: "-0.02em",
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                background: "rgba(37, 99, 235, 0.12)",
                border: "1px solid rgba(37, 99, 235, 0.2)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <SectionIcon name="star" size={16} />
            </span>
            대표 창업가
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {primary.representatives.map((name, i) => (
              <div
                key={i}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  background: `${typeColor}10`,
                  border: `1px solid ${typeColor}22`,
                  borderRadius: "100px",
                }}
              >
                <span
                  style={{
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    background: typeColor,
                    boxShadow: `0 0 6px ${typeColor}88`,
                  }}
                />
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#d0d9f0",
                  }}
                >
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================= */}
        {/* 10. SHARE SECTION                              */}
        {/* ============================================= */}
        <div
          className="result-section"
          style={{
            textAlign: "center",
            padding: "12px 0 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <button
            onClick={handleCopyLink}
            style={{
              width: "100%",
              maxWidth: "520px",
              padding: "16px 24px",
              background: copied
                ? "rgba(56, 189, 248, 0.12)"
                : "rgba(59, 130, 246, 0.06)",
              border: copied
                ? "1px solid rgba(56, 189, 248, 0.3)"
                : "1px solid rgba(59, 130, 246, 0.12)",
              borderRadius: "14px",
              color: copied ? "#38bdf8" : "#e8edf8",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
              transition: "all 0.3s",
              letterSpacing: "-0.01em",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
            onMouseEnter={(e) => {
              if (!copied) {
                e.currentTarget.style.background = "rgba(59, 130, 246, 0.1)";
                e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.2)";
              }
            }}
            onMouseLeave={(e) => {
              if (!copied) {
                e.currentTarget.style.background = "rgba(59, 130, 246, 0.06)";
                e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.12)";
              }
            }}
          >
            {copied ? (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                링크가 복사되었습니다!
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                결과 링크 복사하기
              </>
            )}
          </button>

          <a
            href="/quiz"
            style={{
              fontSize: "14px",
              fontWeight: 500,
              color: "#546584",
              textDecoration: "none",
              transition: "color 0.2s",
              padding: "8px 16px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#8b9dc2";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#546584";
            }}
          >
            다시 테스트하기
          </a>
        </div>
      </div>
    </>
  );
}
