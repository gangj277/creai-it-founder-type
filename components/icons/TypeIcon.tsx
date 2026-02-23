import { TypeCode } from "@/lib/types";

interface TypeIconProps {
  code: TypeCode;
  size?: number;
  className?: string;
}

/**
 * Custom geometric SVG icons for each founder type.
 * Designed with thin strokes and the blue/skyblue palette.
 * viewBox is 48x48, scales via size prop.
 */
export default function TypeIcon({ code, size = 48, className }: TypeIconProps) {
  const gradId = `tg-${code}-${Math.random().toString(36).slice(2, 6)}`;

  const gradients = (
    <defs>
      <linearGradient id={`${gradId}-a`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#38bdf8" />
      </linearGradient>
      <linearGradient id={`${gradId}-b`} x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2563eb" />
        <stop offset="100%" stopColor="#60a5fa" />
      </linearGradient>
    </defs>
  );

  const strokeA = `url(#${gradId}-a)`;
  const strokeB = `url(#${gradId}-b)`;
  const sw = "2";

  const icons: Record<TypeCode, React.ReactNode> = {
    // VIS — Visionary: radiating eye / far-seeing lens
    VIS: (
      <>
        {gradients}
        <circle cx="24" cy="24" r="6" fill="none" stroke={strokeA} strokeWidth={sw} />
        <circle cx="24" cy="24" r="2.5" fill={strokeA} />
        <path d="M6 24c0 0 8-12 18-12s18 12 18 12-8 12-18 12S6 24 6 24z" fill="none" stroke={strokeB} strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="24" y1="4" x2="24" y2="9" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="38" y1="10" x2="34.5" y2="13.5" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="10" y1="10" x2="13.5" y2="13.5" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),

    // ARC — Architect: layered blueprint structure
    ARC: (
      <>
        {gradients}
        <rect x="8" y="8" width="32" height="32" rx="3" fill="none" stroke={strokeB} strokeWidth="1.5" />
        <rect x="14" y="14" width="20" height="20" rx="2" fill="none" stroke={strokeA} strokeWidth={sw} />
        <rect x="20" y="20" width="8" height="8" rx="1" fill="none" stroke={strokeA} strokeWidth={sw} />
        <line x1="24" y1="8" x2="24" y2="14" stroke={strokeB} strokeWidth="1" strokeDasharray="2 2" />
        <line x1="24" y1="34" x2="24" y2="40" stroke={strokeB} strokeWidth="1" strokeDasharray="2 2" />
        <line x1="8" y1="24" x2="14" y2="24" stroke={strokeB} strokeWidth="1" strokeDasharray="2 2" />
        <line x1="34" y1="24" x2="40" y2="24" stroke={strokeB} strokeWidth="1" strokeDasharray="2 2" />
      </>
    ),

    // HUS — Hustler: angular lightning bolt
    HUS: (
      <>
        {gradients}
        <path d="M28 6L14 26h10L18 42l16-22H24L28 6z" fill="none" stroke={strokeA} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M28 6L14 26h10L18 42l16-22H24L28 6z" fill={strokeA} opacity="0.1" />
      </>
    ),

    // ANA — Analyst: crosshair target with precision
    ANA: (
      <>
        {gradients}
        <circle cx="24" cy="24" r="14" fill="none" stroke={strokeB} strokeWidth="1.5" />
        <circle cx="24" cy="24" r="8" fill="none" stroke={strokeA} strokeWidth={sw} />
        <circle cx="24" cy="24" r="2.5" fill={strokeA} />
        <line x1="24" y1="4" x2="24" y2="10" stroke={strokeB} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="38" x2="24" y2="44" stroke={strokeB} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="4" y1="24" x2="10" y2="24" stroke={strokeB} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="38" y1="24" x2="44" y2="24" stroke={strokeB} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),

    // MAK — Maker: hexagonal workshop/tool shape
    MAK: (
      <>
        {gradients}
        <polygon points="24,6 40,15 40,33 24,42 8,33 8,15" fill="none" stroke={strokeB} strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="24,14 33,19 33,29 24,34 15,29 15,19" fill="none" stroke={strokeA} strokeWidth={sw} strokeLinejoin="round" />
        <circle cx="24" cy="24" r="3" fill="none" stroke={strokeA} strokeWidth={sw} />
      </>
    ),

    // IMP — Changemaker: compass/globe with radiating influence
    IMP: (
      <>
        {gradients}
        <circle cx="24" cy="24" r="14" fill="none" stroke={strokeA} strokeWidth={sw} />
        <ellipse cx="24" cy="24" rx="6" ry="14" fill="none" stroke={strokeB} strokeWidth="1" />
        <line x1="10" y1="24" x2="38" y2="24" stroke={strokeB} strokeWidth="1" />
        <line x1="12" y1="17" x2="36" y2="17" stroke={strokeB} strokeWidth="0.75" strokeDasharray="2 2" />
        <line x1="12" y1="31" x2="36" y2="31" stroke={strokeB} strokeWidth="0.75" strokeDasharray="2 2" />
        <line x1="24" y1="4" x2="24" y2="6" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="42" x2="24" y2="44" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="4" y1="24" x2="6" y2="24" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="42" y1="24" x2="44" y2="24" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),

    // OPR — Operator: precision gear
    OPR: (
      <>
        {gradients}
        <circle cx="24" cy="24" r="8" fill="none" stroke={strokeA} strokeWidth={sw} />
        <circle cx="24" cy="24" r="3" fill="none" stroke={strokeA} strokeWidth="1.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 24 + 12 * Math.cos(rad);
          const y1 = 24 + 12 * Math.sin(rad);
          const x2 = 24 + 16 * Math.cos(rad);
          const y2 = 24 + 16 * Math.sin(rad);
          return (
            <line
              key={angle}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={strokeB}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}
      </>
    ),

    // CON — Connector: three interconnected nodes
    CON: (
      <>
        {gradients}
        <circle cx="24" cy="10" r="4" fill="none" stroke={strokeA} strokeWidth={sw} />
        <circle cx="12" cy="34" r="4" fill="none" stroke={strokeA} strokeWidth={sw} />
        <circle cx="36" cy="34" r="4" fill="none" stroke={strokeA} strokeWidth={sw} />
        <line x1="22" y1="14" x2="14" y2="30" stroke={strokeB} strokeWidth="1.5" />
        <line x1="26" y1="14" x2="34" y2="30" stroke={strokeB} strokeWidth="1.5" />
        <line x1="16" y1="34" x2="32" y2="34" stroke={strokeB} strokeWidth="1.5" />
        <circle cx="24" cy="10" r="1.5" fill={strokeA} />
        <circle cx="12" cy="34" r="1.5" fill={strokeA} />
        <circle cx="36" cy="34" r="1.5" fill={strokeA} />
      </>
    ),

    // INV — Inventor: geometric lightbulb with filament
    INV: (
      <>
        {gradients}
        <path d="M18 30c-1-3-4-5.5-4-11a10 10 0 1 1 20 0c0 5.5-3 8-4 11" fill="none" stroke={strokeA} strokeWidth={sw} strokeLinecap="round" />
        <line x1="18" y1="34" x2="30" y2="34" stroke={strokeB} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="19" y1="37" x2="29" y2="37" stroke={strokeB} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M21 40a3 3 0 0 0 6 0" fill="none" stroke={strokeB} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="21" y1="24" x2="24" y2="20" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="20" x2="27" y2="24" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="20" x2="24" y2="30" stroke={strokeA} strokeWidth="1" strokeLinecap="round" />
      </>
    ),

    // GRO — Growth Hacker: ascending bars with arrow
    GRO: (
      <>
        {gradients}
        <rect x="8" y="32" width="6" height="8" rx="1" fill={strokeB} opacity="0.3" stroke={strokeB} strokeWidth="1" />
        <rect x="17" y="26" width="6" height="14" rx="1" fill={strokeB} opacity="0.4" stroke={strokeA} strokeWidth="1" />
        <rect x="26" y="18" width="6" height="22" rx="1" fill={strokeA} opacity="0.5" stroke={strokeA} strokeWidth="1.5" />
        <rect x="35" y="10" width="6" height="30" rx="1" fill={strokeA} opacity="0.6" stroke={strokeA} strokeWidth="1.5" />
        <path d="M8 14l12-4 10-2 10-2" fill="none" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M36 4l4 2-1 4" fill="none" stroke={strokeA} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={{ display: "block", flexShrink: 0 }}
    >
      {icons[code]}
    </svg>
  );
}
