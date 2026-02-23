"use client";

import { useReducer, useEffect, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/lib/questions";
import { CTA_CONFIG } from "@/lib/cta";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";

/* -----------------------------------------------------------------------
   State & Reducer (preserved from original)
   ----------------------------------------------------------------------- */
interface QuizState {
  currentIndex: number;
  answers: Record<string, string>;
  isSubmitting: boolean;
  error: string | null;
}

type QuizAction =
  | { type: "SELECT_ANSWER"; questionId: number; label: string }
  | { type: "NEXT_QUESTION" }
  | { type: "PREV_QUESTION" }
  | { type: "SUBMIT_START" }
  | { type: "SUBMIT_ERROR"; error: string }
  | { type: "RESTORE"; state: Partial<QuizState> };

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "SELECT_ANSWER":
      return {
        ...state,
        answers: {
          ...state.answers,
          [String(action.questionId)]: action.label,
        },
        error: null,
      };
    case "NEXT_QUESTION":
      return {
        ...state,
        currentIndex: Math.min(state.currentIndex + 1, QUESTIONS.length - 1),
      };
    case "PREV_QUESTION":
      return {
        ...state,
        currentIndex: Math.max(state.currentIndex - 1, 0),
      };
    case "SUBMIT_START":
      return { ...state, isSubmitting: true, error: null };
    case "SUBMIT_ERROR":
      return { ...state, isSubmitting: false, error: action.error };
    case "RESTORE":
      return { ...state, ...action.state };
    default:
      return state;
  }
}

const STORAGE_KEY = "founder-type-quiz";

/* -----------------------------------------------------------------------
   CTA Checkpoint Banner
   ----------------------------------------------------------------------- */
function CTABanner({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="animate-scale-in">
      <div
        className="relative overflow-hidden"
        style={{
          background: "var(--bg-glass)",
          backdropFilter: "blur(20px) saturate(1.3)",
          WebkitBackdropFilter: "blur(20px) saturate(1.3)",
          border: "1px solid rgba(37, 99, 235, 0.2)",
          borderRadius: "var(--radius-xl)",
          padding: "32px 24px",
          boxShadow:
            "0 0 40px rgba(37, 99, 235, 0.08), var(--shadow-md)",
        }}
      >
        {/* Accent glow */}
        <div
          className="absolute -top-12 right-8 w-28 h-28 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)",
          }}
        />

        {/* Brand badge */}
        <div className="flex items-center gap-2 mb-4">
          <span
            style={{
              display: "inline-block",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background:
                "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              boxShadow: "0 0 10px rgba(37, 99, 235, 0.5)",
            }}
          />
          <span
            style={{
              fontSize: "13px",
              fontWeight: 800,
              letterSpacing: "0.06em",
              background:
                "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {CTA_CONFIG.brandName}
          </span>
        </div>

        {/* Content */}
        <p
          style={{
            fontSize: "17px",
            fontWeight: 700,
            color: "var(--text-primary)",
            lineHeight: 1.5,
            marginBottom: "6px",
          }}
        >
          {CTA_CONFIG.tagline}
        </p>
        <p
          style={{
            fontSize: "13px",
            color: "var(--text-muted)",
            lineHeight: 1.6,
            marginBottom: "20px",
          }}
        >
          AI 기반 창업 역량 강화와 실전 프로젝트를 함께하세요.
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <a
            href={CTA_CONFIG.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "10px 20px",
              fontSize: "13px",
              fontWeight: 700,
              color: "#fff",
              background:
                "linear-gradient(135deg, var(--accent-primary), #1d4ed8)",
              borderRadius: "var(--radius-md)",
              textDecoration: "none",
              border: "none",
              boxShadow:
                "0 0 20px rgba(37, 99, 235, 0.3), var(--shadow-sm)",
              transition: "all 200ms ease",
            }}
          >
            더 알아보기
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </a>
          <button
            onClick={onContinue}
            style={{
              padding: "10px 20px",
              fontSize: "13px",
              fontWeight: 600,
              color: "var(--text-muted)",
              background: "transparent",
              border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              transition: "all 200ms ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--text-secondary)";
              e.currentTarget.style.borderColor = "var(--border-accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--text-muted)";
              e.currentTarget.style.borderColor = "var(--border-default)";
            }}
          >
            계속하기
          </button>
        </div>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------------------
   Dramatic AI Analysis Loading
   ----------------------------------------------------------------------- */
const ANALYSIS_PHRASES = [
  "응답 패턴 분석 중...",
  "5차원 성향 매핑 중...",
  "창업가 유형 매칭 중...",
  "AI 심층 분석 중...",
  "맞춤 인사이트 생성 중...",
];

const FUN_FACTS = [
  {
    icon: "lightbulb",
    title: "알고 계셨나요?",
    text: "성공한 창업가의 평균 나이는 45세입니다. 20대 천재 창업가는 극히 일부에 불과해요.",
  },
  {
    icon: "chart",
    title: "스타트업 통계",
    text: "Y Combinator 출신 스타트업의 평균 창업팀 규모는 2.5명입니다. 혼자보다 함께일 때 성공 확률이 높아요.",
  },
  {
    icon: "brain",
    title: "AI 분석 비하인드",
    text: "지금 AI가 당신의 답변에서 150개 이상의 성향 신호를 추출하고 있어요. 사소한 선택에도 성향이 드러납니다.",
  },
  {
    icon: "rocket",
    title: "창업 인사이트",
    text: "스티브 잡스는 전형적인 비전 제시형, 워즈니악은 메이커형이었어요. 최고의 팀은 서로 다른 유형의 조합입니다.",
  },
  {
    icon: "target",
    title: "유형의 힘",
    text: "자신의 창업가 유형을 아는 사람은 공동창업자 매칭 성공률이 2.3배 높다는 연구 결과가 있어요.",
  },
  {
    icon: "puzzle",
    title: "재미있는 사실",
    text: "일론 머스크(VIS)와 그웬 숏웰(OPR)의 조합은 비전+운영의 전형적인 시너지 사례입니다.",
  },
  {
    icon: "sparkle",
    title: "분석 팁",
    text: "창업가 유형은 고정된 것이 아니에요. 경험과 환경에 따라 보조 유형이 강화되기도 합니다.",
  },
  {
    icon: "globe",
    title: "글로벌 트렌드",
    text: "실리콘밸리에서 가장 많은 유형은 비전 제시형(VIS)과 메이커형(MAK)이지만, 유니콘 CEO 중에는 전략 분석형(ANA)이 가장 많아요.",
  },
];

function FunFactIcon({ name }: { name: string }) {
  const iconMap: Record<string, React.ReactNode> = {
    lightbulb: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
      </svg>
    ),
    chart: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
    brain: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a6 6 0 0 1 6 6c0 2.5-1.5 4.5-3 5.5V16h-6v-2.5C7.5 12.5 6 10.5 6 8a6 6 0 0 1 6-6z" />
        <path d="M9 18h6M10 22h4" />
      </svg>
    ),
    rocket: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
    target: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
      </svg>
    ),
    puzzle: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.315 8.685a.98.98 0 0 1 .837-.276c.47.07.802.48.968.925a2.501 2.501 0 1 0 3.214-3.214c-.446-.166-.855-.497-.925-.968a.979.979 0 0 1 .276-.837l1.61-1.61a2.404 2.404 0 0 1 1.705-.707c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.969a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02z" />
      </svg>
    ),
    sparkle: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z" />
      </svg>
    ),
    globe: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  };
  return <>{iconMap[name] ?? null}</>;
}

function AnalysisLoader() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [factIdx, setFactIdx] = useState(() => Math.floor(Math.random() * FUN_FACTS.length));
  const [factVisible, setFactVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % ANALYSIS_PHRASES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setFactVisible(false);
      setTimeout(() => {
        setFactIdx((prev) => (prev + 1) % FUN_FACTS.length);
        setFactVisible(true);
      }, 400);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentFact = FUN_FACTS[factIdx];

  return (
    <div
      className="flex flex-col items-center justify-center gap-8"
      style={{ minHeight: "60vh" }}
    >
      {/* Orbital visualization */}
      <div className="relative" style={{ width: "140px", height: "140px" }}>
        {/* Center pulsing core */}
        <div
          className="absolute top-1/2 left-1/2"
          style={{
            width: "24px",
            height: "24px",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            background:
              "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
            boxShadow:
              "0 0 30px rgba(37, 99, 235, 0.5), 0 0 60px rgba(37, 99, 235, 0.2)",
            animation: "breathe 2.5s ease-in-out infinite",
          }}
        />

        {/* Inner ring */}
        <div
          className="absolute top-1/2 left-1/2"
          style={{
            width: "80px",
            height: "80px",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            border: "1px solid rgba(37, 99, 235, 0.15)",
          }}
        />

        {/* Outer ring */}
        <div
          className="absolute top-1/2 left-1/2"
          style={{
            width: "120px",
            height: "120px",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            border: "1px solid rgba(56, 189, 248, 0.1)",
          }}
        />

        {/* Orbiting dots */}
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2"
            style={{
              width: "8px",
              height: "8px",
              marginLeft: "-4px",
              marginTop: "-4px",
              animation: `orbit ${3 + i * 0.5}s linear infinite`,
              animationDelay: `${i * 0.4}s`,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background:
                  i % 2 === 0
                    ? "var(--accent-primary)"
                    : "var(--accent-secondary)",
                boxShadow:
                  i % 2 === 0
                    ? "0 0 10px rgba(37, 99, 235, 0.5)"
                    : "0 0 10px rgba(56, 189, 248, 0.5)",
                opacity: 0.9,
              }}
            />
          </div>
        ))}

        {/* Reverse orbiting dots */}
        {[0, 1, 2].map((i) => (
          <div
            key={`rev-${i}`}
            className="absolute top-1/2 left-1/2"
            style={{
              width: "5px",
              height: "5px",
              marginLeft: "-2.5px",
              marginTop: "-2.5px",
              animation: `orbit-reverse ${4 + i * 0.7}s linear infinite`,
              animationDelay: `${i * 0.6}s`,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background: "var(--accent-secondary)",
                boxShadow: "0 0 8px rgba(56, 189, 248, 0.4)",
                opacity: 0.6,
              }}
            />
          </div>
        ))}

        {/* Scan line effect */}
        <div
          className="absolute inset-x-0 top-0 bottom-0 pointer-events-none overflow-hidden"
          style={{ borderRadius: "50%" }}
        >
          <div
            style={{
              position: "absolute",
              inset: "0",
              background:
                "linear-gradient(180deg, transparent 0%, rgba(37, 99, 235, 0.06) 50%, transparent 100%)",
              animation: "scan-line 2.5s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      {/* Text */}
      <div className="text-center">
        <p
          className="animate-fade-in"
          style={{
            fontSize: "18px",
            fontWeight: 800,
            color: "var(--text-primary)",
            marginBottom: "8px",
            letterSpacing: "-0.01em",
          }}
        >
          AI가 당신의 창업가 유형을 분석 중
        </p>
        <p
          key={phraseIdx}
          className="animate-fade-in"
          style={{
            fontSize: "14px",
            fontWeight: 500,
            color: "var(--text-muted)",
            minHeight: "21px",
          }}
        >
          {ANALYSIS_PHRASES[phraseIdx]}
        </p>
      </div>

      {/* Fake progress bar */}
      <AnalysisProgressBar />

      {/* Fun fact card */}
      <div
        style={{
          width: "100%",
          maxWidth: "340px",
          padding: "20px",
          background: "var(--bg-glass)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(59, 130, 246, 0.12)",
          borderRadius: "var(--radius-lg)",
          opacity: factVisible ? 1 : 0,
          transform: factVisible ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
      >
        <div className="flex items-center gap-2" style={{ marginBottom: "10px" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "30px",
              height: "30px",
              borderRadius: "var(--radius-sm)",
              background: "rgba(37, 99, 235, 0.1)",
              color: "var(--accent-secondary)",
              flexShrink: 0,
            }}
          >
            <FunFactIcon name={currentFact.icon} />
          </span>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "var(--accent-secondary)",
              textTransform: "uppercase",
            }}
          >
            {currentFact.title}
          </span>
        </div>
        <p
          style={{
            fontSize: "13.5px",
            fontWeight: 500,
            color: "var(--text-secondary)",
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          {currentFact.text}
        </p>
      </div>
    </div>
  );
}

function AnalysisProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stages = [12, 28, 45, 58, 72, 85, 92];
    let idx = 0;
    const timer = setInterval(() => {
      if (idx < stages.length) {
        setProgress(stages[idx]);
        idx++;
      }
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        width: "200px",
        height: "3px",
        borderRadius: "100px",
        background: "var(--border-subtle)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${progress}%`,
          borderRadius: "100px",
          background:
            "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
          boxShadow: "0 0 10px rgba(37, 99, 235, 0.4)",
          transition: "width 1.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
}

/* -----------------------------------------------------------------------
   CTA Checkpoints: show CTA banner at these question indices
   ----------------------------------------------------------------------- */
const CTA_CHECKPOINTS = new Set([5, 10]); // After answering Q5 and Q10

/* -----------------------------------------------------------------------
   Main QuizContainer
   ----------------------------------------------------------------------- */
export default function QuizContainer() {
  const router = useRouter();
  const [showCTA, setShowCTA] = useState(false);

  const [state, dispatch] = useReducer(quizReducer, {
    currentIndex: 0,
    answers: {},
    isSubmitting: false,
    error: null,
  });

  // Restore from sessionStorage
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({
          type: "RESTORE",
          state: {
            currentIndex: parsed.currentIndex ?? 0,
            answers: parsed.answers ?? {},
          },
        });
      }
    } catch {
      // ignore
    }
  }, []);

  // Save to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentIndex: state.currentIndex,
          answers: state.answers,
        })
      );
    } catch {
      // ignore
    }
  }, [state.currentIndex, state.answers]);

  const currentQuestion = QUESTIONS[state.currentIndex];
  const isLastQuestion = state.currentIndex === QUESTIONS.length - 1;
  const answeredCount = Object.keys(state.answers).length;
  const currentAnswer = state.answers[String(currentQuestion.id)] ?? null;

  const handleSelect = useCallback(
    (label: string) => {
      dispatch({
        type: "SELECT_ANSWER",
        questionId: currentQuestion.id,
        label,
      });

      // Auto-advance after 300ms (except last question)
      if (!isLastQuestion) {
        setTimeout(() => {
          // Check if we should show CTA at this checkpoint
          const nextIndex = state.currentIndex + 1;
          if (CTA_CHECKPOINTS.has(nextIndex)) {
            setShowCTA(true);
          } else {
            dispatch({ type: "NEXT_QUESTION" });
          }
        }, 300);
      }
    },
    [currentQuestion.id, isLastQuestion, state.currentIndex]
  );

  const handleCTAContinue = useCallback(() => {
    setShowCTA(false);
    dispatch({ type: "NEXT_QUESTION" });
  }, []);

  const handleSubmit = async () => {
    if (answeredCount < QUESTIONS.length) return;

    dispatch({ type: "SUBMIT_START" });

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: state.answers }),
      });

      if (!res.ok) {
        throw new Error("분석에 실패했습니다. 다시 시도해주세요.");
      }

      const data = await res.json();
      sessionStorage.removeItem(STORAGE_KEY);
      router.push(`/result/${data.id}`);
    } catch (err) {
      dispatch({
        type: "SUBMIT_ERROR",
        error:
          err instanceof Error
            ? err.message
            : "알 수 없는 오류가 발생했습니다.",
      });
    }
  };

  /* --- Loading state: dramatic AI analysis --- */
  if (state.isSubmitting) {
    return <AnalysisLoader />;
  }

  /* --- CTA checkpoint banner --- */
  if (showCTA) {
    return (
      <div className="w-full max-w-lg mx-auto">
        <ProgressBar
          current={answeredCount}
          total={QUESTIONS.length}
          currentIndex={state.currentIndex}
        />
        <div className="mt-8">
          <CTABanner onContinue={handleCTAContinue} />
        </div>
      </div>
    );
  }

  /* --- Main quiz UI --- */
  return (
    <div className="w-full max-w-lg mx-auto">
      <ProgressBar
        current={answeredCount}
        total={QUESTIONS.length}
        currentIndex={state.currentIndex}
      />

      <div className="mt-8">
        <QuestionCard
          key={currentQuestion.id}
          questionNumber={currentQuestion.id}
          scenario={currentQuestion.scenario}
          question={currentQuestion.question}
          options={currentQuestion.options}
          selectedAnswer={currentAnswer}
          onSelect={handleSelect}
        />
      </div>

      {/* Navigation */}
      <div className="mt-8 flex items-center justify-between">
        <button
          onClick={() => dispatch({ type: "PREV_QUESTION" })}
          disabled={state.currentIndex === 0}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "10px 18px",
            fontSize: "13px",
            fontWeight: 600,
            color: "var(--text-muted)",
            background: "transparent",
            border: "none",
            borderRadius: "var(--radius-md)",
            cursor: state.currentIndex === 0 ? "not-allowed" : "pointer",
            opacity: state.currentIndex === 0 ? 0.3 : 1,
            transition: "all 200ms ease",
          }}
          onMouseEnter={(e) => {
            if (state.currentIndex !== 0) {
              e.currentTarget.style.color = "var(--text-secondary)";
              e.currentTarget.style.background = "rgba(59, 130, 246, 0.06)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--text-muted)";
            e.currentTarget.style.background = "transparent";
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          이전
        </button>

        {isLastQuestion && currentAnswer ? (
          <button
            onClick={handleSubmit}
            disabled={answeredCount < QUESTIONS.length}
            className="animate-scale-in"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 32px",
              fontSize: "15px",
              fontWeight: 800,
              color: "#fff",
              background:
                "linear-gradient(135deg, var(--accent-primary), #1d4ed8)",
              border: "none",
              borderRadius: "var(--radius-lg)",
              cursor:
                answeredCount < QUESTIONS.length
                  ? "not-allowed"
                  : "pointer",
              opacity:
                answeredCount < QUESTIONS.length ? 0.5 : 1,
              boxShadow:
                "0 0 30px rgba(37, 99, 235, 0.3), 0 4px 16px rgba(0, 0, 0, 0.4)",
              transition: "all 250ms ease",
              animation: "pulse-glow 2s ease-in-out infinite",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px) scale(1.02)";
              e.currentTarget.style.boxShadow =
                "0 0 50px rgba(37, 99, 235, 0.4), 0 8px 24px rgba(0, 0, 0, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow =
                "0 0 30px rgba(37, 99, 235, 0.3), 0 4px 16px rgba(0, 0, 0, 0.4)";
            }}
          >
            결과 보기
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        ) : (
          <button
            onClick={() => dispatch({ type: "NEXT_QUESTION" })}
            disabled={!currentAnswer}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "10px 18px",
              fontSize: "13px",
              fontWeight: 600,
              color: currentAnswer
                ? "var(--accent-primary)"
                : "var(--text-muted)",
              background: "transparent",
              border: "none",
              borderRadius: "var(--radius-md)",
              cursor: !currentAnswer ? "not-allowed" : "pointer",
              opacity: !currentAnswer ? 0.3 : 1,
              transition: "all 200ms ease",
            }}
            onMouseEnter={(e) => {
              if (currentAnswer) {
                e.currentTarget.style.background =
                  "rgba(37, 99, 235, 0.06)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            다음
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {/* Error display */}
      {state.error && (
        <div
          className="mt-6 animate-fade-in"
          style={{
            padding: "14px 18px",
            background: "rgba(239, 68, 68, 0.08)",
            border: "1px solid rgba(239, 68, 68, 0.2)",
            borderRadius: "var(--radius-md)",
            fontSize: "14px",
            fontWeight: 500,
            color: "#f87171",
            lineHeight: 1.5,
          }}
        >
          <div className="flex items-start gap-2.5">
            <svg
              className="flex-shrink-0 mt-0.5"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {state.error}
          </div>
        </div>
      )}
    </div>
  );
}
