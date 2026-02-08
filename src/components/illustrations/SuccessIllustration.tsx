export function SuccessIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="成功"
    >
      {/* 外側のグロー */}
      <circle cx="60" cy="60" r="40" fill="#5f9681" opacity="0.06" />

      {/* メインの円 */}
      <circle cx="60" cy="60" r="30" fill="url(#successGrad)" />

      {/* チェックマーク */}
      <path
        d="M44 60 L54 70 L76 48"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* キラキラ星 */}
      <path d="M25 30 L27 35 L25 40 L23 35Z" fill="#c4a35e" opacity="0.6" />
      <path d="M25 30 L30 33 L25 36 L20 33Z" fill="#c4a35e" opacity="0.6" />

      <path d="M92 25 L93 29 L92 33 L91 29Z" fill="#c4a35e" opacity="0.5" />
      <path d="M92 25 L96 27 L92 29 L88 27Z" fill="#c4a35e" opacity="0.5" />

      <path d="M95 75 L96 78 L95 81 L94 78Z" fill="#c4a35e" opacity="0.4" />
      <path d="M95 75 L98 77 L95 79 L92 77Z" fill="#c4a35e" opacity="0.4" />

      <path d="M18 70 L19 73 L18 76 L17 73Z" fill="#5f9681" opacity="0.4" />
      <path d="M18 70 L21 72 L18 74 L15 72Z" fill="#5f9681" opacity="0.4" />

      <circle cx="30" cy="90" r="2" fill="#c4a35e" opacity="0.3" />
      <circle cx="88" cy="50" r="1.5" fill="#c4a35e" opacity="0.35" />

      <defs>
        <linearGradient id="successGrad" x1="30" y1="30" x2="90" y2="90">
          <stop offset="0%" stopColor="#6b9e7a" />
          <stop offset="100%" stopColor="#5f9681" />
        </linearGradient>
      </defs>
    </svg>
  );
}
