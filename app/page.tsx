import Link from "next/link";
import { TYPE_PROFILES } from "@/lib/type-profiles";
import { CTA_CONFIG } from "@/lib/cta";
import TypeIcon from "@/components/icons/TypeIcon";
import SectionIcon from "@/components/icons/SectionIcon";
import WelcomeModal from "@/components/WelcomeModal";

/* ───────────────────────────────────────────────
   CSS Keyframes & Custom Styles (inline <style>)
   ─────────────────────────────────────────────── */
const LANDING_CSS = `
  @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css');

  .landing-root {
    --bg-deep: #050a18;
    --blue: #2563eb;
    --blue-light: #3b82f6;
    --sky: #38bdf8;
    --text-primary: #e8edf8;
    --text-secondary: #8b9dc2;
    --text-muted: #546584;
    --glass-bg: rgba(11, 22, 50, 0.72);
    --glass-border: rgba(59, 130, 246, 0.08);
    font-family: "Pretendard Variable", "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    background: var(--bg-deep);
    color: var(--text-primary);
    overflow-x: hidden;
  }

  /* --- Grid pattern overlay --- */
  .grid-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    background-image:
      linear-gradient(rgba(59, 130, 246, 0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(59, 130, 246, 0.02) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  /* --- Ambient orbs --- */
  .orb-blue {
    position: fixed;
    top: -180px;
    left: -120px;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    animation: orb-drift 20s ease-in-out infinite alternate;
  }
  .orb-sky {
    position: fixed;
    bottom: -200px;
    right: -150px;
    width: 700px;
    height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.07) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    animation: orb-drift 25s ease-in-out infinite alternate-reverse;
  }

  @keyframes orb-drift {
    0% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(30px, 20px) scale(1.05); }
    100% { transform: translate(-20px, -15px) scale(0.97); }
  }

  /* --- Slide-up entrance --- */
  @keyframes slide-up {
    from {
      opacity: 0;
      transform: translateY(40px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .anim-up {
    opacity: 0;
    animation: slide-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  /* --- Scale-in for cards --- */
  @keyframes scale-in {
    from {
      opacity: 0;
      transform: scale(0.88);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  .anim-scale {
    opacity: 0;
    animation: scale-in 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  /* --- Fade in --- */
  @keyframes fade-in-subtle {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .anim-fade {
    opacity: 0;
    animation: fade-in-subtle 0.8s ease-out forwards;
  }

  /* --- Hero text gradient shimmer --- */
  @keyframes gradient-shift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  .text-gradient-animated {
    background: linear-gradient(135deg, #2563eb, #38bdf8, #60a5fa, #38bdf8, #2563eb);
    background-size: 300% 300%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: gradient-shift 6s ease-in-out infinite;
  }

  /* --- Floating particles in hero --- */
  @keyframes particle-float {
    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
    25% { transform: translateY(-30px) rotate(90deg); opacity: 0.7; }
    50% { transform: translateY(-50px) rotate(180deg); opacity: 0.4; }
    75% { transform: translateY(-20px) rotate(270deg); opacity: 0.6; }
  }
  .particle {
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    pointer-events: none;
  }

  /* --- CTA button glow & hover --- */
  .cta-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 18px 44px;
    background: linear-gradient(135deg, #2563eb, #3b82f6);
    color: #fff;
    font-size: 18px;
    font-weight: 700;
    border: none;
    border-radius: 14px;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow:
      0 4px 24px rgba(37, 99, 235, 0.3),
      0 0 0 0 rgba(37, 99, 235, 0);
  }
  .cta-btn:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow:
      0 8px 40px rgba(37, 99, 235, 0.45),
      0 0 60px rgba(37, 99, 235, 0.15);
  }
  .cta-btn:active {
    transform: translateY(0) scale(0.99);
  }

  /* --- Glassmorphic card --- */
  .glass-card {
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .glass-card:hover {
    border-color: rgba(37, 99, 235, 0.18);
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
  }

  /* --- Type card icon hover --- */
  .type-card-icon {
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .glass-card:hover .type-card-icon {
    transform: scale(1.15) rotate(-4deg);
  }

  /* --- Step number ring --- */
  .step-ring {
    position: relative;
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.15), rgba(56, 189, 248, 0.1));
    border: 1px solid rgba(37, 99, 235, 0.2);
    font-size: 16px;
    font-weight: 800;
    color: var(--blue);
  }

  /* --- Bottom CTA banner --- */
  .cta-banner {
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.06) 0%, rgba(56, 189, 248, 0.04) 100%);
    border: 1px solid rgba(37, 99, 235, 0.1);
    border-radius: 20px;
    padding: 48px 32px;
    text-align: center;
  }
  .cta-banner::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse at 20% 50%, rgba(37, 99, 235, 0.05) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 50%, rgba(56, 189, 248, 0.03) 0%, transparent 50%);
    pointer-events: none;
  }

  /* --- Topbar --- */
  .topbar {
    position: sticky;
    top: 0;
    z-index: 100;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    background: rgba(5, 10, 24, 0.8);
    border-bottom: 1px solid rgba(59, 130, 246, 0.06);
  }

  /* --- Scanline decoration for hero --- */
  @keyframes scanline {
    from { transform: translateY(-100%); }
    to { transform: translateY(100vh); }
  }
  .hero-scanline {
    position: absolute;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.12), transparent);
    animation: scanline 8s linear infinite;
    pointer-events: none;
  }

  /* --- Section divider glow line --- */
  .glow-divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.18), rgba(56, 189, 248, 0.12), transparent);
    margin: 0 auto;
    max-width: 480px;
  }

  /* --- Responsive --- */
  @media (max-width: 640px) {
    .hero-title { font-size: 36px !important; }
    .types-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .cta-btn { padding: 16px 32px; font-size: 16px; }
  }
`;

/* ───────────────────────────────────────────────
   Stagger delay helper
   ─────────────────────────────────────────────── */
function stagger(base: number, index: number, step = 0.07) {
  return { animationDelay: `${base + index * step}s` };
}

/* ───────────────────────────────────────────────
   Particles data (static positions for SSR)
   ─────────────────────────────────────────────── */
const PARTICLES = [
  { left: "12%", top: "18%", size: 3, color: "rgba(37,99,235,0.45)", dur: "7s", delay: "0s" },
  { left: "85%", top: "25%", size: 2, color: "rgba(56,189,248,0.35)", dur: "9s", delay: "1s" },
  { left: "45%", top: "70%", size: 4, color: "rgba(37,99,235,0.25)", dur: "8s", delay: "2s" },
  { left: "70%", top: "15%", size: 3, color: "rgba(56,189,248,0.3)", dur: "10s", delay: "0.5s" },
  { left: "25%", top: "80%", size: 2, color: "rgba(37,99,235,0.35)", dur: "6s", delay: "3s" },
  { left: "90%", top: "60%", size: 3, color: "rgba(56,189,248,0.25)", dur: "11s", delay: "1.5s" },
  { left: "8%",  top: "55%", size: 2, color: "rgba(37,99,235,0.3)", dur: "7.5s", delay: "2.5s" },
  { left: "55%", top: "35%", size: 3, color: "rgba(56,189,248,0.2)", dur: "9.5s", delay: "0.8s" },
];

/* ───────────────────────────────────────────────
   How-it-works steps data
   ─────────────────────────────────────────────── */
const STEPS: { step: string; title: string; desc: string; iconName: "quiz" | "analyze" | "report" | "share" }[] = [
  {
    step: "01",
    title: "시나리오 퀴즈",
    desc: "15개의 창업 시나리오에서 가장 자연스러운 행동을 선택하세요",
    iconName: "quiz",
  },
  {
    step: "02",
    title: "AI 하이브리드 분석",
    desc: "규칙 기반 + AI 하이브리드 분석으로 정확한 유형을 도출합니다",
    iconName: "analyze",
  },
  {
    step: "03",
    title: "5차원 결과 리포트",
    desc: "5차원 분석, 강점/약점, 최적 공동창업자 유형까지 한눈에",
    iconName: "report",
  },
  {
    step: "04",
    title: "공유하기",
    desc: "고유 링크로 친구에게 결과를 공유하고 비교해보세요",
    iconName: "share",
  },
];

/* ═══════════════════════════════════════════════
   Page Component
   ═══════════════════════════════════════════════ */
export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: LANDING_CSS }} />

      <div className="landing-root" style={{ minHeight: "100vh", position: "relative" }}>
        {/* Background layers */}
        <div className="grid-overlay" />
        <div className="orb-blue" />
        <div className="orb-sky" />

        {/* ─── Topbar ─── */}
        <header className="topbar">
          <div
            style={{
              maxWidth: 1080,
              margin: "0 auto",
              padding: "12px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {/* Brand pill */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "5px 14px",
                  background:
                    "linear-gradient(135deg, rgba(37,99,235,0.1), rgba(56,189,248,0.06))",
                  border: "1px solid rgba(37,99,235,0.18)",
                  borderRadius: 100,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#2563eb",
                    boxShadow: "0 0 8px rgba(37,99,235,0.6)",
                  }}
                />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#3b82f6",
                  }}
                >
                  {CTA_CONFIG.brandName}
                </span>
              </div>
              <span
                style={{
                  fontSize: 11,
                  color: "#546584",
                  fontWeight: 500,
                }}
              >
                {CTA_CONFIG.tagline}
              </span>
            </div>

            <Link
              href="/quiz"
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#3b82f6",
                textDecoration: "none",
                padding: "6px 16px",
                border: "1px solid rgba(37,99,235,0.25)",
                borderRadius: 8,
                transition: "all 0.2s",
              }}
            >
              테스트 시작
            </Link>
          </div>
        </header>

        {/* ─── Hero Section ─── */}
        <section
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "100px 24px 80px",
            textAlign: "center",
            minHeight: "85vh",
          }}
        >
          {/* Floating particles */}
          {PARTICLES.map((p, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                background: p.color,
                animation: `particle-float ${p.dur} ease-in-out infinite`,
                animationDelay: p.delay,
              }}
            />
          ))}

          {/* Scanline */}
          <div className="hero-scanline" />

          {/* Overline badge */}
          <div
            className="anim-up"
            style={{
              ...stagger(0.1, 0),
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 20px",
              background: "rgba(37, 99, 235, 0.06)",
              border: "1px solid rgba(37, 99, 235, 0.12)",
              borderRadius: 100,
              marginBottom: 32,
            }}
          >
            <SectionIcon name="brain" size={16} />
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#8b9dc2",
                letterSpacing: "0.02em",
              }}
            >
              AI 기반 창업가 유형 분석
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="anim-up hero-title"
            style={{
              ...stagger(0.15, 1),
              fontSize: 56,
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              maxWidth: 600,
              marginBottom: 20,
            }}
          >
            당신은 어떤
            <br />
            <span className="text-gradient-animated">
              창업가 형
            </span>
            <br />
            인가요?
          </h1>

          {/* Sub text */}
          <p
            className="anim-up"
            style={{
              ...stagger(0.15, 2),
              fontSize: 18,
              lineHeight: 1.7,
              color: "#8b9dc2",
              maxWidth: 420,
              marginBottom: 44,
            }}
          >
            15개의 시나리오에 답하면
            <br />
            AI가 당신의 창업가 유형을 분석해드립니다
          </p>

          {/* CTA Button */}
          <div className="anim-up" style={stagger(0.15, 3)}>
            <Link href="/quiz" className="cta-btn">
              <span>테스트 시작하기</span>
              <span style={{ fontSize: 20, lineHeight: 1 }}>&rarr;</span>
            </Link>
          </div>

          {/* Meta info */}
          <p
            className="anim-up"
            style={{
              ...stagger(0.15, 4),
              marginTop: 20,
              fontSize: 13,
              color: "#546584",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#546584" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="13" r="9" /><path d="M12 9v4l3 2" /><path d="M12 4V2" /><path d="M10 2h4" />
              </svg>
              약 3분 소요
            </span>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#546584" }} />
            <span>무료</span>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#546584" }} />
            <span>회원가입 불필요</span>
          </p>
        </section>

        {/* ─── Divider ─── */}
        <div className="glow-divider anim-fade" style={{ animationDelay: "0.8s" }} />

        {/* ─── 10 Types Preview Grid ─── */}
        <section style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            {/* Section header */}
            <div
              className="anim-up"
              style={{
                ...stagger(0.3, 0),
                textAlign: "center",
                marginBottom: 48,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#3b82f6",
                  marginBottom: 12,
                }}
              >
                10 TYPES
              </span>
              <h2
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#e8edf8",
                }}
              >
                10가지 창업가 유형
              </h2>
              <p
                style={{
                  marginTop: 12,
                  fontSize: 15,
                  color: "#546584",
                  lineHeight: 1.6,
                }}
              >
                데이터 분석가부터 비전 제시자까지, 당신은 어디에 해당할까요?
              </p>
            </div>

            {/* Grid */}
            <div
              className="types-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: 14,
              }}
            >
              {TYPE_PROFILES.map((type, i) => (
                <div
                  key={type.code}
                  className="glass-card anim-scale"
                  style={{
                    ...stagger(0.5, i, 0.06),
                    padding: "24px 12px 20px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <div className="type-card-icon" style={{ marginBottom: 12 }}>
                    <TypeIcon code={type.code} size={36} />
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: "#e8edf8",
                      marginBottom: 4,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {type.nameKo}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: "#546584",
                      fontWeight: 500,
                    }}
                  >
                    {type.nameEn}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Divider ─── */}
        <div className="glow-divider" />

        {/* ─── How it works ─── */}
        <section style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            <div
              className="anim-up"
              style={{
                ...stagger(0.3, 0),
                textAlign: "center",
                marginBottom: 48,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#38bdf8",
                  marginBottom: 12,
                }}
              >
                HOW IT WORKS
              </span>
              <h2
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#e8edf8",
                }}
              >
                이렇게 진행됩니다
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {STEPS.map((item, i) => (
                <div
                  key={item.step}
                  className="glass-card anim-up"
                  style={{
                    ...stagger(0.5, i, 0.1),
                    padding: "24px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 20,
                  }}
                >
                  <div className="step-ring">
                    <SectionIcon name={item.iconName} size={22} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#e8edf8",
                        marginBottom: 6,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 14,
                        color: "#8b9dc2",
                        lineHeight: 1.6,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Divider ─── */}
        <div className="glow-divider" />

        {/* ─── Bottom CTA Banner ─── */}
        <section style={{ padding: "80px 24px 40px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <div className="cta-banner anim-up" style={{ animationDelay: "0.3s" }}>
              {/* Brand pill inside */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 16px",
                  background:
                    "linear-gradient(135deg, rgba(37,99,235,0.1), rgba(56,189,248,0.06))",
                  border: "1px solid rgba(37,99,235,0.15)",
                  borderRadius: 100,
                  marginBottom: 24,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#2563eb",
                    boxShadow: "0 0 8px rgba(37,99,235,0.6)",
                  }}
                />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#3b82f6",
                  }}
                >
                  {CTA_CONFIG.brandName}
                </span>
              </div>

              <h2
                style={{
                  fontSize: 26,
                  fontWeight: 800,
                  color: "#e8edf8",
                  lineHeight: 1.4,
                  letterSpacing: "-0.02em",
                  marginBottom: 12,
                }}
              >
                {CTA_CONFIG.brandName}과 함께
                <br />
                아이디어를 현실로 만들어보세요
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: "#8b9dc2",
                  lineHeight: 1.7,
                  marginBottom: 32,
                  maxWidth: 400,
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                AI와 창업을 결합한 프로젝트, 네트워킹, 그리고 성장의 기회.
                <br />
                연세대학교 {CTA_CONFIG.brandName}에서 시작하세요.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 12,
                  justifyContent: "center",
                }}
              >
                <a
                  href={CTA_CONFIG.landingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-btn"
                  style={{ fontSize: 15, padding: "14px 32px" }}
                >
                  {CTA_CONFIG.brandName} 알아보기 &rarr;
                </a>
                <Link
                  href="/quiz"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "14px 32px",
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#8b9dc2",
                    border: "1px solid rgba(59, 130, 246, 0.12)",
                    borderRadius: 14,
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                >
                  테스트 먼저 해보기
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Footer ─── */}
        <footer
          style={{
            position: "relative",
            zIndex: 1,
            padding: "40px 24px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: "#3d4f6e",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontWeight: 600, color: "#546584" }}>
                {CTA_CONFIG.brandName}
              </span>
              <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#3d4f6e" }} />
              <span>{CTA_CONFIG.tagline}</span>
            </div>
            <span style={{ color: "#2a3754" }}>
              &copy; 2025 {CTA_CONFIG.brandName}. Built with Next.js & AI.
            </span>
          </div>
        </footer>
      </div>

      {/* Welcome Modal (client component) */}
      <WelcomeModal />
    </>
  );
}
