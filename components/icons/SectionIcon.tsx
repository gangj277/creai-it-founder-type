type IconName =
  | "brain"
  | "bolt"
  | "sprout"
  | "rocket"
  | "star"
  | "handshake"
  | "quiz"
  | "analyze"
  | "report"
  | "share";

interface SectionIconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/**
 * Custom SVG icons for section headers and decorative elements.
 * Geometric, minimal stroke-based design in blue/skyblue palette.
 */
export default function SectionIcon({ name, size = 20, className }: SectionIconProps) {
  const id = `si-${name}-${Math.random().toString(36).slice(2, 6)}`;
  const ga = `url(#${id}-a)`;
  const gb = `url(#${id}-b)`;

  const gradients = (
    <defs>
      <linearGradient id={`${id}-a`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#38bdf8" />
      </linearGradient>
      <linearGradient id={`${id}-b`} x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
    </defs>
  );

  const icons: Record<IconName, React.ReactNode> = {
    // Brain — neural network nodes
    brain: (
      <>
        {gradients}
        <circle cx="12" cy="6" r="2.5" fill="none" stroke={ga} strokeWidth="1.5" />
        <circle cx="6" cy="14" r="2.5" fill="none" stroke={ga} strokeWidth="1.5" />
        <circle cx="18" cy="14" r="2.5" fill="none" stroke={ga} strokeWidth="1.5" />
        <circle cx="9" cy="21" r="2.5" fill="none" stroke={gb} strokeWidth="1.5" />
        <circle cx="15" cy="21" r="2.5" fill="none" stroke={gb} strokeWidth="1.5" />
        <line x1="10.5" y1="8" x2="7.5" y2="12" stroke={ga} strokeWidth="1" />
        <line x1="13.5" y1="8" x2="16.5" y2="12" stroke={ga} strokeWidth="1" />
        <line x1="7" y1="16.5" x2="8" y2="19" stroke={gb} strokeWidth="1" />
        <line x1="17" y1="16.5" x2="16" y2="19" stroke={gb} strokeWidth="1" />
        <line x1="12" y1="8.5" x2="12" y2="12" stroke={ga} strokeWidth="1" opacity="0.5" />
        <circle cx="12" cy="6" r="1" fill={ga} />
        <circle cx="6" cy="14" r="1" fill={ga} />
        <circle cx="18" cy="14" r="1" fill={ga} />
        <circle cx="9" cy="21" r="1" fill={gb} />
        <circle cx="15" cy="21" r="1" fill={gb} />
      </>
    ),

    // Bolt — angular power stroke
    bolt: (
      <>
        {gradients}
        <path d="M14 2L6 14h6l-2 10 10-13h-6L14 2z" fill={ga} opacity="0.15" stroke={ga} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      </>
    ),

    // Sprout — upward growth
    sprout: (
      <>
        {gradients}
        <path d="M12 22V12" stroke={ga} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 16c-4-1-7-5-7-9 5 0 8 4 7 9z" fill={ga} opacity="0.12" stroke={ga} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 12c3-1 6-4 6-8-4 0-7 3-6 8z" fill={gb} opacity="0.12" stroke={gb} strokeWidth="1.5" strokeLinejoin="round" />
      </>
    ),

    // Rocket — geometric upward thrust
    rocket: (
      <>
        {gradients}
        <path d="M12 3c0 0-6 6-6 14h12c0-8-6-14-6-14z" fill={ga} opacity="0.1" stroke={ga} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2" fill="none" stroke={gb} strokeWidth="1.5" />
        <path d="M6 17l-2 4h3" fill="none" stroke={gb} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 17l2 4h-3" fill="none" stroke={gb} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="10" y1="21" x2="10" y2="23" stroke={ga} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="21" x2="12" y2="24" stroke={ga} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="14" y1="21" x2="14" y2="23" stroke={ga} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),

    // Star — diamond/gem facets
    star: (
      <>
        {gradients}
        <path d="M12 2l3 8h8l-6.5 5 2.5 8L12 18l-7 5 2.5-8L1 10h8z" fill={ga} opacity="0.1" stroke={ga} strokeWidth="1.5" strokeLinejoin="round" />
      </>
    ),

    // Handshake — two geometric hands meeting
    handshake: (
      <>
        {gradients}
        <path d="M2 14l5-5 4 2 5-5" fill="none" stroke={ga} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 14l-5-5-4 2-5-5" fill="none" stroke={gb} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 15l3 3 2-1 2 2 2-1 2 2" fill="none" stroke={ga} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7" cy="15" r="1.5" fill={ga} opacity="0.3" stroke={ga} strokeWidth="1" />
        <circle cx="17" cy="15" r="1.5" fill={gb} opacity="0.3" stroke={gb} strokeWidth="1" />
      </>
    ),

    // Quiz — question mark in a geometric frame
    quiz: (
      <>
        {gradients}
        <rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke={ga} strokeWidth="1.5" />
        <path d="M9 9c0-2 2-3 3-3s3 1 3 3c0 1.5-1.5 2-3 3v1" fill="none" stroke={gb} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="17" r="1" fill={gb} />
      </>
    ),

    // Analyze — concentric scanning rings
    analyze: (
      <>
        {gradients}
        <circle cx="12" cy="12" r="9" fill="none" stroke={gb} strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="12" cy="12" r="5" fill="none" stroke={ga} strokeWidth="1.5" />
        <circle cx="12" cy="12" r="1.5" fill={ga} />
        <line x1="12" y1="1" x2="12" y2="3" stroke={ga} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="21" x2="12" y2="23" stroke={ga} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="1" y1="12" x2="3" y2="12" stroke={ga} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="21" y1="12" x2="23" y2="12" stroke={ga} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),

    // Report — chart/document
    report: (
      <>
        {gradients}
        <rect x="4" y="2" width="16" height="20" rx="2" fill="none" stroke={ga} strokeWidth="1.5" />
        <rect x="7" y="14" width="3" height="5" rx="0.5" fill={gb} opacity="0.3" stroke={gb} strokeWidth="0.75" />
        <rect x="11.5" y="11" width="3" height="8" rx="0.5" fill={ga} opacity="0.4" stroke={ga} strokeWidth="0.75" />
        <rect x="16" y="8" width="0" height="0" rx="0" fill="none" />
        <line x1="7" y1="6" x2="17" y2="6" stroke={gb} strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <line x1="7" y1="9" x2="13" y2="9" stroke={gb} strokeWidth="1" strokeLinecap="round" opacity="0.3" />
      </>
    ),

    // Share — outward arrows from center
    share: (
      <>
        {gradients}
        <circle cx="12" cy="12" r="3" fill="none" stroke={ga} strokeWidth="1.5" />
        <path d="M12 9V3" stroke={ga} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9 5l3-3 3 3" fill="none" stroke={ga} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 12h6" stroke={gb} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M19 9l3 3-3 3" fill="none" stroke={gb} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 15v6" stroke={gb} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M3 12h-0" fill="none" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={{ display: "block", flexShrink: 0 }}
    >
      {icons[name]}
    </svg>
  );
}
