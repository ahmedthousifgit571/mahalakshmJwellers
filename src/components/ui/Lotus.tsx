import { LOTUS_PATHS } from "@/components/three/geometry";

export default function Lotus({ className = "", draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg viewBox="0 0 100 84" className={className} fill="none" aria-hidden>
      {LOTUS_PATHS.map((d) => (
        <path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={1.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          {...(draw ? { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 } : {})}
        />
      ))}
      <circle cx="50" cy="8" r="2.2" fill="currentColor" />
    </svg>
  );
}
