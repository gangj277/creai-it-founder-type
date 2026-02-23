import QuizContainer from "@/components/quiz/QuizContainer";

export const metadata = {
  title: "퀴즈 진행 | 당신은 어떤 창업가 형인가요?",
  description: "15개의 시나리오에 답하고 당신의 창업가 유형을 알아보세요.",
};

export default function QuizPage() {
  return (
    <main
      style={{
        position: "relative",
        minHeight: "100dvh",
        paddingTop: "var(--topbar-height)",
      }}
    >
      {/* Topbar */}
      <div className="topbar">
        <a href="/" className="topbar-logo">
          CREAI+IT
        </a>
        <div className="topbar-divider" />
        <span className="topbar-tagline">창업가 유형 테스트</span>
      </div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "32px 16px 48px",
        }}
      >
        {/* Header */}
        <div
          className="text-center animate-fade-in"
          style={{ marginBottom: "32px" }}
        >
          <h1
            style={{
              fontSize: "22px",
              fontWeight: 800,
              color: "var(--text-primary)",
              letterSpacing: "-0.02em",
              marginBottom: "6px",
            }}
          >
            창업가 유형 테스트
          </h1>
          <p
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "var(--text-muted)",
            }}
          >
            15개 시나리오 / 약 3분 소요
          </p>
        </div>

        <QuizContainer />
      </div>
    </main>
  );
}
