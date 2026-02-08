export function DashboardIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="ダッシュボード"
    >
      {/* 太陽 */}
      <circle cx="60" cy="48" r="16" fill="#c4a35e" opacity="0.2" />
      <circle cx="60" cy="48" r="10" fill="#c4a35e" opacity="0.3" />

      {/* 光線 */}
      <line x1="60" y1="28" x2="60" y2="22" stroke="#c4a35e" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
      <line x1="74" y1="34" x2="78" y2="30" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
      <line x1="46" y1="34" x2="42" y2="30" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
      <line x1="80" y1="48" x2="86" y2="48" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
      <line x1="40" y1="48" x2="34" y2="48" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />

      {/* 奥の丘 */}
      <path
        d="M0 80 Q20 60 40 68 Q60 55 80 65 Q100 58 120 75 L120 100 L0 100Z"
        fill="#89b8a5"
        opacity="0.25"
      />

      {/* 手前の丘 */}
      <path
        d="M0 90 Q15 75 35 80 Q55 70 75 78 Q95 72 120 85 L120 105 L0 105Z"
        fill="#5f9681"
        opacity="0.35"
      />

      {/* 最前面の丘 */}
      <path
        d="M0 95 Q30 85 60 88 Q90 85 120 92 L120 110 L0 110Z"
        fill="#5f9681"
        opacity="0.2"
      />

      {/* 小さな木 */}
      <line x1="30" y1="82" x2="30" y2="76" stroke="#4a7d69" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <circle cx="30" cy="73" r="4" fill="#5f9681" opacity="0.5" />

      <line x1="85" y1="78" x2="85" y2="71" stroke="#4a7d69" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <circle cx="85" cy="68" r="5" fill="#89b8a5" opacity="0.4" />

      {/* 小さな雲 */}
      <ellipse cx="25" cy="38" rx="10" ry="4" fill="white" opacity="0.3" />
      <ellipse cx="90" cy="35" rx="8" ry="3" fill="white" opacity="0.25" />
    </svg>
  );
}
