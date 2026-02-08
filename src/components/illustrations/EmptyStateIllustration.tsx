export function EmptyStateIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="まだデータがありません"
    >
      {/* 地面 */}
      <ellipse cx="60" cy="95" rx="35" ry="6" fill="#ece7e1" opacity="0.6" />

      {/* 土 */}
      <path
        d="M40 92 Q50 88 60 90 Q70 88 80 92 Q82 98 78 100 Q70 102 60 100 Q50 102 42 100 Q38 98 40 92Z"
        fill="#d4cec6"
        opacity="0.6"
      />

      {/* 茎 */}
      <path
        d="M60 90 Q58 78 60 65"
        stroke="#5f9681"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* 左の小さな葉 */}
      <path
        d="M58 80 Q48 74 50 78 Q46 82 58 80"
        fill="#89b8a5"
        opacity="0.8"
      />

      {/* 右の葉 */}
      <path
        d="M60 72 Q72 64 70 70 Q74 74 60 72"
        fill="#5f9681"
        opacity="0.8"
      />

      {/* 上の新芽 */}
      <path
        d="M60 65 Q55 55 58 58 Q56 50 60 65"
        fill="#5f9681"
        opacity="0.7"
      />
      <path
        d="M60 65 Q65 55 62 58 Q64 50 60 65"
        fill="#89b8a5"
        opacity="0.7"
      />

      {/* 水滴 */}
      <path
        d="M44 58 Q45 52 46 58 Q45 60 44 58Z"
        fill="#89b8a5"
        opacity="0.5"
      />
      <path
        d="M42 64 Q43 60 44 64 Q43 66 42 64Z"
        fill="#89b8a5"
        opacity="0.3"
      />

      {/* 小さなキラキラ - 成長を表す */}
      <circle cx="70" cy="55" r="1.5" fill="#c4a35e" opacity="0.5" />
      <circle cx="48" cy="48" r="1" fill="#c4a35e" opacity="0.4" />
      <circle cx="75" cy="68" r="1" fill="#c4a35e" opacity="0.3" />

      {/* 点線の上昇ライン - 成長を暗示 */}
      <path
        d="M72 85 Q74 78 76 72"
        stroke="#c5ddd3"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="2 3"
        fill="none"
        opacity="0.4"
      />
    </svg>
  );
}
