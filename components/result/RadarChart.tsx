"use client";

import { DimensionScores } from "@/lib/types";
import { DIMENSION_LABELS } from "@/lib/type-profiles";

interface RadarChartProps {
  scores: DimensionScores;
  size?: number;
}

export default function RadarChart({ scores, size = 320 }: RadarChartProps) {
  const center = size / 2;
  const radius = size * 0.34;
  const labelRadius = size * 0.46;
  const dims = DIMENSION_LABELS;
  const angleStep = (2 * Math.PI) / dims.length;
  const startAngle = -Math.PI / 2;

  function getPoint(index: number, value: number): [number, number] {
    const angle = startAngle + index * angleStep;
    const r = radius * value;
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)];
  }

  // Grid rings
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];
  const gridPaths = gridLevels.map((level) => {
    const points = dims.map((_, i) => getPoint(i, level));
    return points.map((p) => `${p[0]},${p[1]}`).join(" ");
  });

  // Axis spokes
  const axisEndpoints = dims.map((_, i) => getPoint(i, 1));

  // Data polygon: map score from [-1, +1] to display range [0, 1]
  const dataPoints = dims.map((dim, i) => {
    const normalizedValue = (scores[dim.code] + 1) / 2;
    const clampedValue = Math.max(0.05, Math.min(1, normalizedValue));
    return getPoint(i, clampedValue);
  });
  const dataPath = dataPoints.map((p) => `${p[0]},${p[1]}`).join(" ");

  // Labels positioned around the chart
  const labelPositions = dims.map((_, i) => {
    const angle = startAngle + i * angleStep;
    return {
      x: center + labelRadius * Math.cos(angle),
      y: center + labelRadius * Math.sin(angle),
    };
  });

  const chartId = `radar-${Math.random().toString(36).slice(2, 8)}`;

  return (
    <div className="relative">
      <svg
        viewBox={`-30 -10 ${size + 60} ${size + 20}`}
        width="100%"
        height="100%"
        style={{ maxWidth: size + 60, maxHeight: size + 20 }}
        className="mx-auto"
      >
        <defs>
          {/* Blue gradient fill for data polygon */}
          <radialGradient id={`${chartId}-fill`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.05" />
          </radialGradient>

          {/* Glow filter for the data stroke */}
          <filter id={`${chartId}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="0.15 0 0 0 0  0.39 0 0 0 0  0.92 0 0 0 0  0 0 0 0.7 0"
            />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Point glow filter */}
          <filter id={`${chartId}-point-glow`} x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="0.15 0 0 0 0  0.39 0 0 0 0  0.92 0 0 0 0  0 0 0 0.9 0"
            />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Subtle grid glow */}
          <filter id={`${chartId}-grid-glow`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Stroke gradient */}
          <linearGradient id={`${chartId}-stroke-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>

        {/* Background subtle radial */}
        <circle
          cx={center}
          cy={center}
          r={radius * 1.15}
          fill="none"
          stroke="rgba(59, 130, 246, 0.04)"
          strokeWidth="0.5"
        />

        {/* Grid rings */}
        {gridPaths.map((points, i) => (
          <polygon
            key={`grid-${i}`}
            points={points}
            fill="none"
            stroke={i === gridLevels.length - 1 ? "rgba(59, 130, 246, 0.12)" : "rgba(59, 130, 246, 0.06)"}
            strokeWidth={i === gridLevels.length - 1 ? "1" : "0.75"}
            strokeDasharray={i === gridLevels.length - 1 ? "none" : "3 3"}
          />
        ))}

        {/* Axis spokes */}
        {axisEndpoints.map((point, i) => (
          <line
            key={`axis-${i}`}
            x1={center}
            y1={center}
            x2={point[0]}
            y2={point[1]}
            stroke="rgba(59, 130, 246, 0.08)"
            strokeWidth="0.75"
          />
        ))}

        {/* Center dot */}
        <circle cx={center} cy={center} r="2" fill="rgba(59, 130, 246, 0.2)" />

        {/* Data fill polygon */}
        <polygon
          points={dataPath}
          fill={`url(#${chartId}-fill)`}
          stroke="none"
          style={{
            animation: "radar-fill-in 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both",
          }}
        />

        {/* Data stroke polygon with glow */}
        <polygon
          points={dataPath}
          fill="none"
          stroke={`url(#${chartId}-stroke-grad)`}
          strokeWidth="2.5"
          strokeLinejoin="round"
          filter={`url(#${chartId}-glow)`}
          style={{
            animation: "radar-stroke-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both",
          }}
        />

        {/* Data points with glow */}
        {dataPoints.map((point, i) => (
          <g key={`point-${i}`}>
            {/* Outer glow circle */}
            <circle
              cx={point[0]}
              cy={point[1]}
              r="8"
              fill="rgba(37, 99, 235, 0.15)"
              filter={`url(#${chartId}-point-glow)`}
              style={{
                animation: `radar-point-pulse 3s ease-in-out ${i * 0.15}s infinite`,
              }}
            />
            {/* Main dot */}
            <circle
              cx={point[0]}
              cy={point[1]}
              r="4.5"
              fill="#050a18"
              stroke="#2563eb"
              strokeWidth="2.5"
              style={{
                animation: `radar-point-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.6 + i * 0.1}s both`,
              }}
            />
            {/* Inner bright dot */}
            <circle
              cx={point[0]}
              cy={point[1]}
              r="1.5"
              fill="#60a5fa"
              style={{
                animation: `radar-point-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.7 + i * 0.1}s both`,
              }}
            />
          </g>
        ))}

        {/* Labels */}
        {labelPositions.map((pos, i) => {
          const dim = dims[i];
          const score = scores[dim.code];
          const poleLabel = score >= 0 ? dim.positivePole : dim.negativePole;

          return (
            <g
              key={`label-${i}`}
              style={{
                animation: `radar-label-in 0.6s ease-out ${0.8 + i * 0.08}s both`,
              }}
            >
              {/* Dimension Korean name */}
              <text
                x={pos.x}
                y={pos.y - 7}
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  fill: "#e8edf8",
                  letterSpacing: "0.02em",
                }}
              >
                {dim.nameKo}
              </text>
              {/* Pole label */}
              <text
                x={pos.x}
                y={pos.y + 8}
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  fill: "#3b82f6",
                  letterSpacing: "0.04em",
                }}
              >
                {poleLabel}
              </text>
            </g>
          );
        })}
      </svg>

      {/* CSS keyframes for radar animations */}
      <style>{`
        @keyframes radar-fill-in {
          from {
            opacity: 0;
            transform: scale(0.3);
            transform-origin: center;
          }
          to {
            opacity: 1;
            transform: scale(1);
            transform-origin: center;
          }
        }
        @keyframes radar-stroke-in {
          from {
            opacity: 0;
            stroke-dashoffset: 600;
            stroke-dasharray: 600;
          }
          to {
            opacity: 1;
            stroke-dashoffset: 0;
            stroke-dasharray: 600;
          }
        }
        @keyframes radar-point-in {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes radar-point-pulse {
          0%, 100% {
            opacity: 0.3;
            r: 8;
          }
          50% {
            opacity: 0.6;
            r: 12;
          }
        }
        @keyframes radar-label-in {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
