export function ErpIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="ERP トラッカー"
    >
      {/* 背景の空 */}
      <circle cx="60" cy="40" r="30" fill="#c5ddd3" opacity="0.1" />

      {/* 奥の山 */}
      <path
        d="M10 95 L40 50 L70 95 Z"
        fill="#89b8a5"
        opacity="0.3"
      />

      {/* メインの山 */}
      <path
        d="M30 95 L65 35 L100 95 Z"
        fill="url(#erpMtnGrad)"
        opacity="0.8"
      />

      {/* 雪冠 */}
      <path
        d="M58 45 L65 35 L72 45 Q65 48 58 45Z"
        fill="white"
        opacity="0.6"
      />

      {/* 点線の道 */}
      <path
        d="M50 90 Q55 80 60 75 Q62 68 63 60 Q64 55 65 45"
        stroke="#ece7e1"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 4"
        fill="none"
        opacity="0.8"
      />

      {/* 旗 */}
      <line x1="65" y1="35" x2="65" y2="22" stroke="#c4a35e" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M65 22 L78 26 L65 30Z"
        fill="#c4a35e"
        opacity="0.8"
      />

      {/* 地面 */}
      <path
        d="M5 95 Q30 90 60 92 Q90 90 115 95 L115 105 L5 105 Z"
        fill="#ece7e1"
        opacity="0.5"
      />

      {/* 小さな草 */}
      <path d="M25 93 Q26 88 27 93" stroke="#89b8a5" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M85 94 Q86 89 87 94" stroke="#89b8a5" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />

      {/* キラキラ (頂上付近) */}
      <circle cx="72" cy="28" r="1.5" fill="#c4a35e" opacity="0.6" />
      <circle cx="58" cy="25" r="1" fill="#c4a35e" opacity="0.4" />

      <defs>
        <linearGradient id="erpMtnGrad" x1="30" y1="35" x2="100" y2="95">
          <stop offset="0%" stopColor="#4a7d69" />
          <stop offset="100%" stopColor="#5f9681" />
        </linearGradient>
      </defs>
    </svg>
  );
}
