"use client";

import dynamic from "next/dynamic";

const Marquee3D = dynamic(() => import("@/components/Marquee3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-16 sm:h-20 bg-primary flex items-center justify-center text-white/90 font-bold text-xs uppercase tracking-widest">
      HANDGEMACHT ✦ REGIONALE ZUTATEN ✦ TÄGLICH FRISCH
    </div>
  ),
});

export default function Marquee3DWrapper({
  items,
  className,
}: {
  items?: string[];
  className?: string;
}) {
  return (
    <div className="w-full relative bg-primary">
      <Marquee3D items={items} className={className} />
    </div>
  );
}
