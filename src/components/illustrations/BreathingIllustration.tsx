export function BreathingIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="呼吸法"
    >
      {/* 同心円 - 呼吸のリズム */}
      <circle cx="60" cy="60" r="42" stroke="#c5ddd3" strokeWidth="1" opacity="0.4" />
      <circle cx="60" cy="60" r="34" stroke="#89b8a5" strokeWidth="1.5" opacity="0.4" />
      <circle cx="60" cy="60" r="26" stroke="#5f9681" strokeWidth="1.5" opacity="0.3" />

      {/* メインの円 */}
      <circle cx="60" cy="60" r="18" fill="url(#breathGrad)" opacity="0.8" />
      <circle cx="60" cy="60" r="12" fill="#89b8a5" opacity="0.3" />

      {/* 風のライン - 上 */}
      <path
        d="M40 36 Q50 30 60 33 Q70 36 80 32"
        stroke="#5f9681"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M35 28 Q48 22 60 25 Q72 28 85 24"
        stroke="#89b8a5"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />

      {/* 風のライン - 下 */}
      <path
        d="M40 84 Q50 90 60 87 Q70 84 80 88"
        stroke="#5f9681"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M35 92 Q48 98 60 95 Q72 92 85 96"
        stroke="#89b8a5"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />

      {/* 左右の風 */}
      <path
        d="M24 50 Q20 55 22 60 Q20 65 24 70"
        stroke="#c5ddd3"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M96 50 Q100 55 98 60 Q100 65 96 70"
        stroke="#c5ddd3"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />

      {/* 中心のドット */}
      <circle cx="60" cy="60" r="3" fill="#5f9681" opacity="0.6" />

      <defs>
        <linearGradient id="breathGrad" x1="42" y1="42" x2="78" y2="78">
          <stop offset="0%" stopColor="#5f9681" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#89b8a5" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
