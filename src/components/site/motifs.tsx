import { cn } from "@/lib/utils";

/** Line-art khinkali. `animated` draws it, twists the knot and lets steam rise. */
export function KhinkaliMark({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  const draw = animated ? "draw" : undefined;
  return (
    <svg
      viewBox={animated ? "0 -30 120 130" : "0 10 120 96"}
      fill="none"
      stroke="currentColor"
      strokeWidth={animated ? 2.2 : 5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {animated && (
        <g strokeWidth={1.8}>
          <path className="steam" d="M42 12c-5-6 5-10 0-17s4-10 0-16" />
          <path className="steam steam-2" d="M60 8c-5-6 5-10 0-17s4-10 0-16" />
          <path className="steam steam-3" d="M78 12c-5-6 5-10 0-17s4-10 0-16" />
        </g>
      )}
      <path
        className={draw}
        pathLength={1}
        d="M54 37C36 41 14 60 20 86c16 10 64 10 80 0 6-26-16-45-34-49"
      />
      <g className={animated ? "khinkali-knot" : undefined}>
        <path className={draw} pathLength={1} d="M54 37c-2-8 1-14 6-15 5 1 8 7 6 15Z" />
      </g>
      <g strokeWidth={animated ? 1.6 : 3.5}>
        <path className={cn(draw, draw && "draw-late")} pathLength={1} d="M60 40c-2 18-4 32-6 51" />
        <path className={cn(draw, draw && "draw-late")} pathLength={1} d="M60 40c2 18 4 32 6 51" />
        <path className={cn(draw, draw && "draw-late")} pathLength={1} d="M56 40C46 54 38 68 34 89" />
        <path className={cn(draw, draw && "draw-late")} pathLength={1} d="M64 40c10 14 18 28 22 49" />
      </g>
    </svg>
  );
}

const ARMS = [0, 1, 2, 3, 4, 5, 6];

/** Borjgali, the Georgian seven-armed sun. */
export function Borjgali({ className }: { className?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className={className}>
      <circle r="46" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      {ARMS.map((i) => (
        <path
          key={i}
          transform={`rotate(${(i * 360) / 7})`}
          fill="currentColor"
          d="M0 0C5-16 24-28 40-16 27-19 13-12 0 0Z"
        />
      ))}
      <circle r="4" fill="currentColor" />
    </svg>
  );
}
