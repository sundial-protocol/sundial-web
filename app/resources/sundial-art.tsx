/** The logo's sundial at sunrise: an upright, its shadow, and hour lines. */
export default function SundialArt({ className }: { className?: string }) {
  const centre = { x: 330, y: 240 };
  const hourLines = Array.from({ length: 13 }, (_, i) => {
    const angle = Math.PI + (Math.PI * i) / 12;
    const point = (radius: number) =>
      `${(centre.x + Math.cos(angle) * radius).toFixed(1)} ${(centre.y + Math.sin(angle) * radius).toFixed(1)}`;
    return `M${point(212)}L${point(i % 3 === 0 ? 246 : 230)}`;
  }).join("");

  return (
    <svg
      viewBox="0 0 660 320"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id="art-glow"
          gradientUnits="userSpaceOnUse"
          cx="480"
          cy="46"
          r="420"
        >
          <stop offset="0" stopColor="#ffb70b" stopOpacity="0.55" />
          <stop offset="0.4" stopColor="#f7931a" stopOpacity="0.16" />
          <stop offset="1" stopColor="#f7931a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="art-shadow" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb70b" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffb70b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="660" height="320" fill="url(#art-glow)" />
      <g fill="none" stroke="#ffffff">
        <circle cx={centre.x} cy={centre.y} r="246" strokeOpacity="0.16" />
        <circle cx={centre.x} cy={centre.y} r="190" strokeOpacity="0.1" />
        <path d={hourLines} strokeOpacity="0.55" strokeWidth="2" />
        <path d={`M0 ${centre.y}H660`} strokeOpacity="0.22" />
      </g>
      <circle cx="480" cy="46" r="22" fill="#ffb70b" />
      <path d="M262 240H386L120 306Z" fill="url(#art-shadow)" />
      <path d="M386 96V240H262Z" fill="#ffb70b" />
    </svg>
  );
}
