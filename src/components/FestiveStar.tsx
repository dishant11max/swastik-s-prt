export function FestiveTreeStar({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 64"
      className={`fill-none stroke-current ${className}`}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Animated 8-point topper star above the tree */}
      <g className="animate-star-rays" style={{ transformOrigin: "24px 12px" }}>
        <path d="M24 2v20M14 12h20" />
        <path d="M18.5 6.5l11 11M29.5 6.5l-11 11" opacity="0.65" />
        <circle cx="24" cy="12" r="1.5" className="fill-current" />
      </g>

      {/* Minimal architectural 3-tier pine silhouette */}
      <path d="M24 21L15 33h18L24 21z" />
      <path d="M24 29L12 44h24L24 29z" />
      <path d="M24 38L9 55h30L24 38z" />
      <path d="M24 55v7" />
    </svg>
  );
}
