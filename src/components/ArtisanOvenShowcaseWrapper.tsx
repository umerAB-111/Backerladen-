"use client";

import dynamic from "next/dynamic";

const ArtisanOvenShowcase = dynamic(() => import("./ArtisanOvenShowcase"), {
  ssr: false,
});

export default function ArtisanOvenShowcaseWrapper() {
  return <ArtisanOvenShowcase />;
}
