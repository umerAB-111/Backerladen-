"use client";

import dynamic from "next/dynamic";

const ThreeNavCanvas = dynamic(() => import("./ThreeNavCanvas"), {
  ssr: false,
});

export default function ThreeNavCanvasWrapper({ scrolled }: { scrolled: boolean }) {
  return <ThreeNavCanvas scrolled={scrolled} />;
}
