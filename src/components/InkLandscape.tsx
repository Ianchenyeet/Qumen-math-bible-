export function HeroInkBanner() {
  return (
    <svg
      viewBox="0 0 1200 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full select-none"
    >
      <defs>
        <linearGradient id="inkFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.14" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
        </linearGradient>
        <linearGradient id="inkMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="inkNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.30" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.03" />
        </linearGradient>
        <filter id="inkMist" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Soft vermilion sun / moon disc */}
      <circle cx="965" cy="74" r="30" fill="var(--seal-red)" opacity="0.18" />

      {/* Distant misty peaks (遠山) */}
      <path
        d="M 0 220 Q 120 130 250 175 T 520 140 T 800 165 T 1050 118 L 1200 155 L 1200 300 L 0 300 Z"
        fill="url(#inkFar)"
      />

      {/* Midground ink ridges (中景山巒) */}
      <path
        d="M 0 265 Q 180 185 360 225 T 700 190 T 980 215 T 1200 180 L 1200 300 L 0 300 Z"
        fill="url(#inkMid)"
      />

      {/* Flowing valley mist (山嵐雲霧) */}
      <ellipse cx="620" cy="215" rx="340" ry="26" fill="var(--bg-card)" opacity="0.58" filter="url(#inkMist)" />
      <ellipse cx="260" cy="238" rx="220" ry="20" fill="var(--bg-card)" opacity="0.52" filter="url(#inkMist)" />

      {/* Near ink ridge & lone pine / sampan silhouette (近景山石扁舟) */}
      <path
        d="M 680 300 Q 820 232 970 258 T 1200 225 L 1200 300 Z"
        fill="url(#inkNear)"
      />
      <path
        d="M 865 262 Q 890 258 918 262 L 908 267 L 874 267 Z"
        fill="currentColor"
        opacity="0.32"
      />
      <line
        x1="892"
        y1="262"
        x2="896"
        y2="245"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.32"
      />
    </svg>
  );
}

export function FooterInkMist() {
  return (
    <svg
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none w-full h-10 sm:h-12 select-none text-[var(--text-ink)] opacity-15 dark:opacity-20"
    >
      <defs>
        <linearGradient id="footerInk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.45" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M 0 65 Q 140 28 310 52 T 650 35 T 960 50 T 1200 30 L 1200 80 L 0 80 Z"
        fill="url(#footerInk)"
      />
    </svg>
  );
}
