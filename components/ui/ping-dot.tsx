/** A small status dot with a ripple, used for "available" badges. */
export function PingDot({ color = "#22c55e", size = 8 }: { color?: string; size?: number }) {
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      <span
        className="absolute inset-0 animate-ping rounded-full motion-reduce:animate-none"
        style={{ background: color }}
      />
      <span className="absolute inset-0 rounded-full" style={{ background: color }} />
    </span>
  );
}
