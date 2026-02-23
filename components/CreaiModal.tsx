"use client";

import { useEffect, useState, useCallback } from "react";
import { CTA_CONFIG } from "@/lib/cta";

const STORAGE_KEY = "creai-modal-seen";

export default function CreaiModal() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const timer = setTimeout(() => setOpen(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // SSR or localStorage blocked
    }
  }, []);

  const dismiss = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {}
    }, 350);
  }, []);

  if (!open) return null;

  return (
    <>
      <style>{`
        @keyframes modal-backdrop-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modal-backdrop-out {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes modal-panel-in {
          from {
            opacity: 0;
            transform: scale(0.92) translateY(24px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes modal-panel-out {
          from {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
          to {
            opacity: 0;
            transform: scale(0.92) translateY(24px);
          }
        }
        @keyframes modal-glow-pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.15); }
        }
        @keyframes modal-orb-float {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(12px, -8px); }
          66% { transform: translate(-8px, 6px); }
        }
        @keyframes modal-line-scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(400%); }
        }
      `}</style>

      {/* Backdrop */}
      <div
        onClick={dismiss}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9998,
          background: "rgba(2, 6, 18, 0.75)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          animation: closing
            ? "modal-backdrop-out 0.35s ease-in forwards"
            : "modal-backdrop-in 0.4s ease-out forwards",
        }}
      />

      {/* Panel */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          pointerEvents: "none",
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            pointerEvents: "auto",
            position: "relative",
            width: "100%",
            maxWidth: "420px",
            background:
              "linear-gradient(165deg, rgba(14, 28, 56, 0.95) 0%, rgba(5, 10, 24, 0.98) 100%)",
            border: "1px solid rgba(37, 99, 235, 0.15)",
            borderRadius: "20px",
            padding: "40px 32px 32px",
            overflow: "hidden",
            animation: closing
              ? "modal-panel-out 0.3s ease-in forwards"
              : "modal-panel-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}
        >
          {/* Decorative orbs */}
          <div
            style={{
              position: "absolute",
              top: "-40px",
              right: "-40px",
              width: "160px",
              height: "160px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, transparent 70%)",
              animation: "modal-glow-pulse 4s ease-in-out infinite",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-30px",
              left: "-30px",
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)",
              animation:
                "modal-orb-float 6s ease-in-out infinite",
              pointerEvents: "none",
            }}
          />

          {/* Scan line effect */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(37,99,235,0.4), transparent)",
              animation: "modal-line-scan 3s linear infinite",
              pointerEvents: "none",
            }}
          />

          {/* Close button */}
          <button
            onClick={dismiss}
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(59, 130, 246, 0.06)",
              border: "1px solid rgba(59, 130, 246, 0.1)",
              borderRadius: "8px",
              color: "#8b9dc2",
              cursor: "pointer",
              fontSize: "18px",
              lineHeight: 1,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(37,99,235,0.15)";
              e.currentTarget.style.color = "#3b82f6";
              e.currentTarget.style.borderColor = "rgba(37,99,235,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(59,130,246,0.06)";
              e.currentTarget.style.color = "#8b9dc2";
              e.currentTarget.style.borderColor = "rgba(59,130,246,0.1)";
            }}
            aria-label="닫기"
          >
            &#x2715;
          </button>

          {/* Brand badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 14px",
              background:
                "linear-gradient(135deg, rgba(37,99,235,0.12), rgba(56,189,248,0.08))",
              border: "1px solid rgba(37,99,235,0.2)",
              borderRadius: "100px",
              marginBottom: "20px",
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

          {/* Content */}
          <h2
            style={{
              fontSize: "22px",
              fontWeight: 800,
              color: "#e8edf8",
              lineHeight: 1.35,
              marginBottom: "12px",
              letterSpacing: "-0.02em",
            }}
          >
            AI x 창업의 미래를
            <br />
            함께 만들어가요
          </h2>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#8b9dc2",
              marginBottom: "28px",
            }}
          >
            {CTA_CONFIG.brandName}은 연세대학교에서 AI와 창업을 결합한 프로젝트를
            진행하는 학회입니다. 이 테스트도 저희가 만들었어요!
          </p>

          {/* Stats row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "12px",
              marginBottom: "28px",
            }}
          >
            {[
              { value: "AI", label: "기반 분석" },
              { value: "10", label: "창업가 유형" },
              { value: "5", label: "차원 분석" },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  textAlign: "center",
                  padding: "14px 8px",
                  background: "rgba(59, 130, 246, 0.04)",
                  border: "1px solid rgba(59, 130, 246, 0.06)",
                  borderRadius: "12px",
                }}
              >
                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: 800,
                    background:
                      "linear-gradient(135deg, #2563eb, #38bdf8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    marginBottom: "4px",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#546584",
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <a
              href={CTA_CONFIG.landingUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "14px 24px",
                background:
                  "linear-gradient(135deg, #2563eb, #3b82f6)",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 700,
                borderRadius: "12px",
                textDecoration: "none",
                transition: "all 0.25s",
                boxShadow: "0 4px 24px rgba(37,99,235,0.25)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 8px 32px rgba(37,99,235,0.4)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 4px 24px rgba(37,99,235,0.25)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {CTA_CONFIG.brandName} 알아보기 &rarr;
            </a>

            <button
              onClick={dismiss}
              style={{
                padding: "12px 24px",
                background: "transparent",
                border: "1px solid rgba(59, 130, 246, 0.12)",
                color: "#8b9dc2",
                fontSize: "14px",
                fontWeight: 500,
                borderRadius: "12px",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "rgba(59,130,246,0.06)";
                e.currentTarget.style.color = "#e8edf8";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#8b9dc2";
              }}
            >
              먼저 테스트 해볼게요
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
