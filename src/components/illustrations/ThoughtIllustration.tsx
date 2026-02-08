export function ThoughtIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="思考記録"
    >
      {/* 頭のシルエット */}
      <path
        d="M45 95 L45 80 Q30 75 28 58 Q26 40 40 32 Q50 24 60 24 Q70 24 80 32 Q94 40 92 58 Q90 75 75 80 L75 95"
        fill="#c5ddd3"
        opacity="0.3"
        stroke="#89b8a5"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* 脳の模様 */}
      <path
        d="M50 55 Q55 48 60 55 Q65 48 70 55"
        stroke="#89b8a5"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M48 65 Q55 58 62 65 Q69 58 72 65"
        stroke="#89b8a5"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />

      {/* 電球 */}
      <circle cx="60" cy="18" r="10" fill="#c4a35e" opacity="0.25" />
      <path
        d="M55 22 Q55 12 60 8 Q65 12 65 22"
        stroke="#c4a35e"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <line x1="57" y1="24" x2="63" y2="24" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />

      {/* 光線 */}
      <line x1="60" y1="2" x2="60" y2="6" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <line x1="46" y1="8" x2="48" y2="11" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line x1="74" y1="8" x2="72" y2="11" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line x1="42" y1="18" x2="46" y2="18" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <line x1="78" y1="18" x2="74" y2="18" stroke="#c4a35e" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />

      {/* キラキラ */}
      <circle cx="30" cy="40" r="1.5" fill="#c4a35e" opacity="0.4" />
      <circle cx="92" cy="45" r="2" fill="#c4a35e" opacity="0.3" />
      <circle cx="38" cy="85" r="1.5" fill="#5f9681" opacity="0.3" />
    </svg>
  );
}
