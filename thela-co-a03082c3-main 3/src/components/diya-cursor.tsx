import { useEffect, useState } from "react";

/**
 * A small lantern (diya) flame that follows the pointer on fine-pointer
 * devices — the handcrafted cursor from the brand concept.
 */
export function DiyaCursor() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (!pos) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-[60] hidden lg:block"
      style={{ left: pos.x, top: pos.y, transform: "translate(-50%, -50%)" }}
    >
      <div className="animate-ember absolute -inset-8 rounded-full bg-brass/25 blur-2xl" />
      <svg viewBox="0 0 40 40" className="relative h-8 w-8" fill="none" aria-hidden="true">
        <path
          d="M20 6c4 6 7 8 7 13a7 7 0 0 1-14 0c0-5 3-7 7-13Z"
          fill="var(--gold)"
          opacity="0.9"
        />
        <path
          d="M6 26c3 5 8 7 14 7s11-2 14-7c-4 1-9 1.6-14 1.6S10 27 6 26Z"
          stroke="var(--copper)"
          strokeWidth="1.6"
          fill="color-mix(in oklab, var(--terracotta) 70%, black)"
        />
      </svg>
    </div>
  );
}
