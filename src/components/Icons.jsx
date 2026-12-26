export function GithubIcon({ size = 16, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({ size = 16, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/** Claude Code pixel mascot (Clawd) with blinking eyes and subtle walking legs */
export function ClaudeIcon({ width = 36, className = "" }) {
  const height = Math.round((width * 10) / 16);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 10"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Left & right pixel arms */}
      <rect x="0" y="4" width="2" height="2" fill="#D97757" />
      <rect x="14" y="4" width="2" height="2" fill="#D97757" />
      {/* Main body */}
      <rect x="2" y="0" width="12" height="8" fill="#D97757" />
      {/* Four pixel legs (two animated pairs) */}
      <g className="clawd-legs-a" fill="#D97757">
        <rect x="3" y="8" width="1" height="2" />
        <rect x="10" y="8" width="1" height="2" />
      </g>
      <g className="clawd-legs-b" fill="#D97757">
        <rect x="5" y="8" width="1" height="2" />
        <rect x="12" y="8" width="1" height="2" />
      </g>
      {/* Eyes with subtle natural blink */}
      <g className="clawd-eyes" fill="#141414">
        <rect x="4" y="2" width="1" height="2" />
        <rect x="11" y="2" width="1" height="2" />
      </g>
    </svg>
  );
}

/** OpenAI Codex puffy blue-lavender cloud icon with white >_ terminal prompt */
export function CodexIcon({ size = 34, className = "", gradientId = "codex-cloud-grad" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="24" y1="6" x2="36" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8B0FF" />
          <stop offset="48%" stopColor="#7B92FF" />
          <stop offset="100%" stopColor="#3550FF" />
        </linearGradient>
      </defs>
      {/* Fluffy multi-lobed Codex cloud silhouette sharing one seamless gradient */}
      <g fill={`url(#${gradientId})`}>
        <circle cx="28.5" cy="18.5" r="11.5" />
        <circle cx="41.5" cy="21.5" r="11" />
        <circle cx="46" cy="34.5" r="10.5" />
        <circle cx="35.5" cy="46" r="10.5" />
        <circle cx="22.5" cy="41.5" r="11.5" />
        <circle cx="17.5" cy="29" r="10.5" />
        <circle cx="32" cy="33" r="15" />
      </g>
      {/* Crisp white terminal chevron > and gently blinking cursor _ */}
      <path
        d="M21 25.5L25.8 32.5L21 39.5"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="codex-cursor"
        d="M33.5 39.5H43.5"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Google Gemini four-point sparkle emblem with subtle companion glint */
export function GeminiIcon({ size = 30, className = "", gradientId = "gemini-spark-grad" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="3" y1="3" x2="25" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="48%" stopColor="#8E75FF" />
          <stop offset="100%" stopColor="#E06D94" />
        </linearGradient>
      </defs>
      <path
        d="M13.5 2C13.5 8.35 18.65 13.5 25 13.5C18.65 13.5 13.5 18.65 13.5 25C13.5 18.65 8.35 13.5 2 13.5C8.35 13.5 13.5 8.35 13.5 2Z"
        fill={`url(#${gradientId})`}
      />
      {/* Tiny twinkling companion star */}
      <path
        className="gemini-glint"
        d="M23.2 2.2C23.2 3.9 24.5 5.2 26.2 5.2C24.5 5.2 23.2 6.5 23.2 8.2C23.2 6.5 21.9 5.2 20.2 5.2C21.9 5.2 23.2 3.9 23.2 2.2Z"
        fill="#8E75FF"
      />
    </svg>
  );
}
