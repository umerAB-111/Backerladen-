"use client";

import dynamic from "next/dynamic";

const TwoImageThree = dynamic(() => import("@/components/TwoImageThree"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[460px] bg-cream/50 animate-pulse rounded-3xl" />
  ),
});

export default function TwoImageThreeWrapper({
  image1,
  image2,
  className,
}: {
  image1: string;
  image2: string;
  className?: string;
}) {
  return <TwoImageThree image1={image1} image2={image2} className={className} />;
}
