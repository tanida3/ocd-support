export function WelcomeIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="ようこそ"
    >
      {/* 太陽のアーチ */}
      <path
        d="M30 70 Q60 20 90 70"
        stroke="#f5ecd6"
        strokeWidth="20"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <circle cx="60" cy="38" r="14" fill="#c4a35e" opacity="0.25" />
      <circle cx="60" cy="38" r="8" fill="#c4a35e" opacity="0.4" />

      {/* 鉢 */}
      <path
        d="M40 78 L44 100 L76 100 L80 78 Z"
        fill="#ece7e1"
        stroke="#d4cec6"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="37" y="74" width="46" height="6" rx="3" fill="#d4cec6" />

      {/* 茎 */}
      <path
        d="M60 74 L60 52"
        stroke="#5f9681"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* 左の葉 */}
      <path
        d="M60 62 Q45 50 42 58 Q39 66 60 62"
        fill="#5f9681"
        opacity="0.9"
      />

      {/* 右の葉 */}
      <path
        d="M60 56 Q75 44 78 52 Q81 60 60 56"
        fill="#89b8a5"
        opacity="0.9"
      />

      {/* 上の葉 */}
      <path
        d="M60 52 Q52 36 56 42 Q58 34 60 52"
        fill="#5f9681"
      />
      <path
        d="M60 52 Q68 36 64 42 Q62 34 60 52"
        fill="#89b8a5"
      />

      {/* 小さな芽 */}
      <path
        d="M68 74 Q70 68 72 72"
        stroke="#89b8a5"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="71" cy="67" r="2" fill="#c5ddd3" />

      {/* 土 */}
      <ellipse cx="60" cy="77" rx="18" ry="3" fill="#d4cec6" opacity="0.5" />
    </svg>
  );
}
