"use client";

import { QuizOption } from "@/lib/types";

interface QuestionCardProps {
  questionNumber: number;
  scenario: string;
  question: string;
  options: QuizOption[];
  selectedAnswer: string | null;
  onSelect: (label: string) => void;
}

export default function QuestionCard({
  questionNumber,
  scenario,
  question,
  options,
  selectedAnswer,
  onSelect,
}: QuestionCardProps) {
  return (
    <div className="animate-slide-up">
      {/* Glassmorphic card */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "var(--bg-glass)",
          backdropFilter: "blur(20px) saturate(1.3)",
          WebkitBackdropFilter: "blur(20px) saturate(1.3)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-xl)",
          padding: "28px 24px 32px",
          boxShadow: "var(--shadow-md)",
        }}
      >
        {/* Ambient glow behind card */}
        <div
          className="absolute -top-20 -right-20 w-40 h-40 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(37, 99, 235, 0.07) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-16 -left-16 w-32 h-32 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.04) 0%, transparent 70%)",
          }}
        />

        {/* Scenario badge */}
        <div className="relative mb-5 animate-fade-in">
          <span
            className="inline-flex items-center gap-1.5"
            style={{
              padding: "5px 14px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase" as const,
              color: "var(--accent-primary)",
              background: "rgba(37, 99, 235, 0.1)",
              border: "1px solid rgba(37, 99, 235, 0.2)",
              borderRadius: "100px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--accent-primary)",
                boxShadow: "0 0 8px rgba(37, 99, 235, 0.5)",
              }}
            />
            Q{questionNumber}. {scenario}
          </span>
        </div>

        {/* Question text */}
        <h2
          className="relative animate-fade-in delay-1"
          style={{
            fontSize: "20px",
            fontWeight: 800,
            lineHeight: 1.55,
            color: "var(--text-primary)",
            marginBottom: "28px",
            letterSpacing: "-0.01em",
            textWrap: "balance" as const,
          }}
        >
          {question}
        </h2>

        {/* Options */}
        <div className="relative space-y-3">
          {options.map((option, idx) => {
            const isSelected = selectedAnswer === option.label;
            const delayClass = `delay-${idx + 2}`;

            return (
              <button
                key={option.label}
                onClick={() => onSelect(option.label)}
                className={`animate-fade-in ${delayClass}`}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left" as const,
                  padding: "16px 18px",
                  borderRadius: "var(--radius-lg)",
                  cursor: "pointer",
                  transition: "all 250ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                  border: isSelected
                    ? "1.5px solid rgba(37, 99, 235, 0.6)"
                    : "1.5px solid var(--border-subtle)",
                  background: isSelected
                    ? "rgba(37, 99, 235, 0.08)"
                    : "rgba(11, 20, 38, 0.5)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  boxShadow: isSelected
                    ? "0 0 24px rgba(37, 99, 235, 0.2), 0 0 8px rgba(37, 99, 235, 0.1), inset 0 1px 0 rgba(37, 99, 235, 0.1)"
                    : "inset 0 1px 0 rgba(255, 255, 255, 0.02)",
                  transform: isSelected ? "scale(1.015)" : "scale(1)",
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(37, 99, 235, 0.3)";
                    el.style.background = "rgba(37, 99, 235, 0.04)";
                    el.style.boxShadow = "0 0 16px rgba(37, 99, 235, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.02)";
                    el.style.transform = "translateY(-1px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    const el = e.currentTarget;
                    el.style.borderColor = "var(--border-subtle)";
                    el.style.background = "rgba(11, 20, 38, 0.5)";
                    el.style.boxShadow = "inset 0 1px 0 rgba(255, 255, 255, 0.02)";
                    el.style.transform = "scale(1)";
                  }
                }}
              >
                <div className="flex items-start gap-3.5">
                  {/* Label circle */}
                  <span
                    className="flex-shrink-0 flex items-center justify-center"
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      fontSize: "12px",
                      fontWeight: 800,
                      letterSpacing: "0.02em",
                      transition: "all 250ms ease",
                      background: isSelected
                        ? "linear-gradient(135deg, var(--accent-primary), #1d4ed8)"
                        : "var(--bg-elevated)",
                      color: isSelected
                        ? "#fff"
                        : "var(--text-muted)",
                      border: isSelected
                        ? "none"
                        : "1px solid var(--border-default)",
                      boxShadow: isSelected
                        ? "0 0 12px rgba(37, 99, 235, 0.4)"
                        : "none",
                    }}
                  >
                    {option.label}
                  </span>

                  {/* Option text */}
                  <span
                    style={{
                      fontSize: "15px",
                      lineHeight: 1.6,
                      fontWeight: isSelected ? 600 : 400,
                      color: isSelected
                        ? "var(--text-primary)"
                        : "var(--text-secondary)",
                      transition: "color 200ms ease, font-weight 200ms ease",
                      paddingTop: "2px",
                    }}
                  >
                    {option.text}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
