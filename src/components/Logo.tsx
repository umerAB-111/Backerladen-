export default function Logo({ className = "w-40 sm:w-44" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 250 60"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Bäckerladen Logo"
    >
      {/* ── Emblem: Distinctive Artisan Baker's Seal (Weizenähre & Steinofen-Brot) ── */}
      <g transform="translate(6, 4)">
        {/* Warm circular badge base */}
        <circle
          cx="26"
          cy="26"
          r="24"
          fill="currentColor"
          className="text-primary/10"
        />
        <circle
          cx="26"
          cy="26"
          r="23"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2 3"
          className="text-primary-light/40"
        />

        {/* Traditional Pretzel / Loaf Silhouette - Solid & High Contrast */}
        <path
          d="M14 27C12 18 19 13 26 13C30.5 13 34 15.5 36 19.5C38 15.5 41.5 13 46 13C53 13 60 18 58 27C55.5 36.5 39 42 36 42C33 42 16.5 36.5 14 27Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary"
        />
        {/* Inner pretzel arcs */}
        <path
          d="M26 21C29 25 33 32 36 32C39 32 43 25 46 21"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="text-primary-light"
        />
        {/* Artisanal crust score marks */}
        <path
          d="M23 27L20 32M49 27L52 32M36 15V19"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-primary-light"
        />
      </g>

      {/* ── Typography: Bold, Clear, Premium Serif & Sub-label ── */}
      <g transform="translate(70, 0)">
        {/* Top Eyebrow / Tagline */}
        <text
          x="4"
          y="16"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="0.28em"
          fill="currentColor"
          className="text-primary-light uppercase"
        >
          Handwerk seit 2024
        </text>

        {/* Main Wordmark */}
        <text
          x="3"
          y="41"
          fontFamily="var(--font-serif), Georgia, serif"
          fontSize="27"
          fontWeight="800"
          letterSpacing="-0.02em"
          fill="currentColor"
          className="text-dark"
        >
          Bäcker
        </text>
        <text
          x="100"
          y="41"
          fontFamily="var(--font-serif), Georgia, serif"
          fontSize="27"
          fontWeight="400"
          fontStyle="italic"
          letterSpacing="-0.02em"
          fill="currentColor"
          className="text-primary"
        >
          laden
        </text>

        {/* Subtle decorative wheat dot accent */}
        <circle cx="166" cy="38" r="2.5" fill="currentColor" className="text-primary-light" />
      </g>
    </svg>
  );
}
