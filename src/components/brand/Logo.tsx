type MarkProps = { size?: number; inverted?: boolean; className?: string };

/**
 * The CHROMA mark: a three-quarter disc (the "C") with a single colour tile
 * set into the open quadrant — an asset placed exactly where it belongs.
 */
export function LogoMark({ size = 26, inverted = false, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 4A12 12 0 1 0 24 16H12V4Z" fill={inverted ? "#FBFAF7" : "#16171B"} />
      <rect x="15" y="1" width="12" height="12" rx="2.5" fill="#2F47D0" />
    </svg>
  );
}

export default function Logo({
  inverted = false,
  size = 26,
}: {
  inverted?: boolean;
  size?: number;
}) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="CHROMA">
      <LogoMark size={size} inverted={inverted} />
      <span
        className={`font-display text-[17px] font-semibold tracking-[0.18em] ${inverted ? "text-surface" : "text-ink"}`}
        style={{ fontStretch: "92%" }}
      >
        CHROMA
      </span>
    </span>
  );
}
