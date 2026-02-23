"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  currentIndex: number;
}

export default function ProgressBar({
  current,
  total,
  currentIndex,
}: ProgressBarProps) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="animate-fade-in w-full">
      {/* Top row: counter + percentage */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-baseline gap-1.5">
          <span
            className="text-xl font-extrabold tracking-tight"
            style={{
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {current}
          </span>
          <span
            className="text-sm font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            / {total}
          </span>
        </div>
        <span
          className="text-sm font-bold tabular-nums"
          style={{ color: "var(--text-secondary)" }}
        >
          {percentage}%
        </span>
      </div>

      {/* Main progress bar */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          height: "6px",
          borderRadius: "100px",
          background: "var(--border-subtle)",
        }}
      >
        <div
          className="absolute inset-y-0 left-0"
          style={{
            width: `${percentage}%`,
            borderRadius: "100px",
            background: "linear-gradient(90deg, var(--accent-primary), #60a5fa, var(--accent-secondary))",
            backgroundSize: "200% 100%",
            animation: "gradient-shift 3s ease-in-out infinite",
            boxShadow: "0 0 16px rgba(37, 99, 235, 0.4), 0 0 4px rgba(37, 99, 235, 0.6)",
            transition: "width 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        />
        {/* Glow tip */}
        {percentage > 0 && (
          <div
            className="absolute top-1/2 -translate-y-1/2"
            style={{
              left: `${percentage}%`,
              transform: `translateX(-50%) translateY(-50%)`,
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "var(--accent-primary)",
              boxShadow: "0 0 12px rgba(37, 99, 235, 0.6), 0 0 24px rgba(37, 99, 235, 0.3)",
              animation: "pulse-glow 2s ease-in-out infinite",
              transition: "left 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          />
        )}
      </div>

      {/* Step dots */}
      <div className="flex items-center justify-between mt-3 px-0.5">
        {Array.from({ length: total }, (_, i) => {
          const isAnswered = i < current;
          const isCurrent = i === currentIndex;
          const isActive = isAnswered || isCurrent;

          return (
            <div
              key={i}
              className="relative flex items-center justify-center"
              style={{
                transition: "all 300ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <div
                style={{
                  width: isCurrent ? "10px" : "6px",
                  height: isCurrent ? "10px" : "6px",
                  borderRadius: "50%",
                  background: isAnswered
                    ? "var(--accent-primary)"
                    : isCurrent
                    ? "transparent"
                    : "var(--border-default)",
                  border: isCurrent
                    ? "2px solid var(--accent-primary)"
                    : "none",
                  boxShadow: isActive
                    ? "0 0 8px rgba(37, 99, 235, 0.4)"
                    : "none",
                  transition: "all 300ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
