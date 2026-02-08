export function MoodIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="気分トラッカー"
    >
      {/* 背景の光 */}
      <circle cx="60" cy="58" r="35" fill="#c5ddd3" opacity="0.15" />

      {/* ハート形の花びら */}
      <path
        d="M60 85 Q35 65 40 48 Q45 32 60 45 Q75 32 80 48 Q85 65 60 85Z"
        fill="url(#moodGrad)"
        opacity="0.9"
      />

      {/* 内側のハイライト */}
      <path
        d="M60 78 Q42 62 46 50 Q50 40 60 50 Q70 40 74 50 Q78 62 60 78Z"
        fill="#89b8a5"
        opacity="0.4"
      />

      {/* 花びら - 左上 */}
      <ellipse
        cx="42"
        cy="42"
        rx="10"
        ry="14"
        transform="rotate(-30 42 42)"
        fill="#c5ddd3"
        opacity="0.5"
      />

      {/* 花びら - 右上 */}
      <ellipse
        cx="78"
        cy="42"
        rx="10"
        ry="14"
        transform="rotate(30 78 42)"
        fill="#c5ddd3"
        opacity="0.5"
      />

      {/* キラキラ */}
      <circle cx="35" cy="35" r="2" fill="#c4a35e" opacity="0.6" />
      <circle cx="88" cy="38" r="1.5" fill="#c4a35e" opacity="0.5" />
      <circle cx="45" cy="90" r="1.5" fill="#c4a35e" opacity="0.4" />
      <circle cx="80" cy="82" r="2" fill="#c4a35e" opacity="0.5" />

      <defs>
        <linearGradient id="moodGrad" x1="40" y1="32" x2="80" y2="85">
          <stop offset="0%" stopColor="#5f9681" />
          <stop offset="100%" stopColor="#89b8a5" />
        </linearGradient>
      </defs>
    </svg>
  );
}
