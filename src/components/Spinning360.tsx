"use client";

import { useEffect, useRef } from "react";

export default function Spinning360() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let angle = 0;
    const interval = setInterval(() => {
      angle += 1;
      el.style.transform = `rotateY(${angle}deg)`;
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="perspective-800">
      <div
        ref={ref}
        className="relative w-40 h-40 mx-auto"
        style={{ transformStyle: "preserve-3d", transition: "none" }}
      >
        {Array.from({ length: 8 }).map((_, i) => {
          const rot = (i / 8) * 360;
          return (
            <div
              key={i}
              className="absolute inset-0 flex items-center justify-center"
              style={{
                transform: `rotateY(${rot}deg) translateZ(80px)`,
                backfaceVisibility: "hidden",
              }}
            >
              <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-md border-2 border-primary/20 text-lg font-bold text-primary">
                {["🥖", "🌾", "🔥", "🍞", "🥐", "🌿", "🧂", "💛"][i]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
