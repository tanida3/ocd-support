export function CompulsionIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="強迫行為ログ"
    >
      {/* クリップボードの影 */}
      <rect x="30" y="28" width="64" height="80" rx="8" fill="#c5ddd3" opacity="0.15" />

      {/* クリップボード */}
      <rect
        x="27"
        y="25"
        width="64"
        height="80"
        rx="8"
        fill="white"
        stroke="#89b8a5"
        strokeWidth="1.5"
        opacity="0.9"
      />

      {/* クリップ */}
      <rect x="46" y="19" width="26" height="14" rx="4" fill="#ece7e1" stroke="#d4cec6" strokeWidth="1.5" />
      <rect x="52" y="16" width="14" height="8" rx="3" fill="#d4cec6" />

      {/* チェックリスト行1 - チェック済み */}
      <rect x="36" y="42" width="14" height="14" rx="4" fill="#5f9681" opacity="0.15" stroke="#5f9681" strokeWidth="1.5" />
      <path d="M39 49 L43 53 L48 44" stroke="#5f9681" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="56" y="46" width="28" height="3" rx="1.5" fill="#d4cec6" opacity="0.7" />

      {/* チェックリスト行2 - チェック済み */}
      <rect x="36" y="62" width="14" height="14" rx="4" fill="#5f9681" opacity="0.15" stroke="#5f9681" strokeWidth="1.5" />
      <path d="M39 69 L43 73 L48 64" stroke="#5f9681" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="56" y="66" width="22" height="3" rx="1.5" fill="#d4cec6" opacity="0.7" />

      {/* チェックリスト行3 - 未チェック */}
      <rect x="36" y="82" width="14" height="14" rx="4" fill="white" stroke="#d4cec6" strokeWidth="1.5" />
      <rect x="56" y="86" width="25" height="3" rx="1.5" fill="#d4cec6" opacity="0.5" />

      {/* キラキラ */}
      <circle cx="96" cy="30" r="2" fill="#c4a35e" opacity="0.5" />
      <circle cx="22" cy="60" r="1.5" fill="#c4a35e" opacity="0.4" />
      <circle cx="98" cy="70" r="1.5" fill="#5f9681" opacity="0.3" />
    </svg>
  );
}
