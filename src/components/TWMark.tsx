// The Timewalker Inc. "TW" mark (the same mark used on the vehicle stickers):
// heavy Inter capitals, set tight, in a solid ink square.
export default function TWMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label="Timewalker Inc."
      className={`inline-flex items-center justify-center bg-ink text-paper font-black leading-none select-none ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.44, letterSpacing: `${-size * 0.018}px` }}
    >
      TW
    </span>
  );
}
