export function HeroWaveDolphin({
  id,
  className = "",
}: {
  id: string;
  className?: string;
}) {
  const rainbowId = `${id}-rainbow`;
  const bellyId = `${id}-belly`;
  const glowId = `${id}-glow`;
  const rippleId = `${id}-ripple`;
  const dropId = `${id}-drop`;
  const bubbleId = `${id}-bubble`;

  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`overflow-visible drop-shadow-[0_0_16px_rgba(116,192,252,0.32)] ${className}`}
    >
      <defs>
        <linearGradient
          id={rainbowId}
          gradientUnits="userSpaceOnUse"
          x1="34"
          y1="98"
          x2="206"
          y2="58"
        >
          <stop offset="0%" stopColor="#ff7b93" />
          <stop offset="15%" stopColor="#ff9f43" />
          <stop offset="30%" stopColor="#ffd43b" />
          <stop offset="45%" stopColor="#69db7c" />
          <stop offset="60%" stopColor="#38d9a9" />
          <stop offset="73%" stopColor="#3bc9db" />
          <stop offset="85%" stopColor="#4dabf7" />
          <stop offset="94%" stopColor="#9775fa" />
          <stop offset="100%" stopColor="#e599f7" />
        </linearGradient>
        <linearGradient id={bellyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.18" />
        </linearGradient>
        <radialGradient id={glowId}>
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.28" />
          <stop offset="48%" stopColor="#c4b5fd" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id={rippleId}
          gradientUnits="userSpaceOnUse"
          x1="42"
          y1="0"
          x2="198"
          y2="0"
        >
          <stop offset="0%" stopColor="#38d9a9" stopOpacity="0.15" />
          <stop offset="28%" stopColor="#3bc9db" stopOpacity="0.75" />
          <stop offset="52%" stopColor="#4dabf7" stopOpacity="0.85" />
          <stop offset="76%" stopColor="#9775fa" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ff7b93" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient
          id={dropId}
          gradientUnits="userSpaceOnUse"
          x1="70"
          y1="80"
          x2="180"
          y2="140"
        >
          <stop offset="0%" stopColor="#99f6e4" />
          <stop offset="45%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
        <linearGradient
          id={bubbleId}
          gradientUnits="userSpaceOnUse"
          x1="200"
          y1="110"
          x2="234"
          y2="20"
        >
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="50%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
      </defs>

      <ellipse cx="120" cy="94" rx="104" ry="66" fill={`url(#${glowId})`} />

      <g className="hero-dolphin-leap">
        {/* Main silhouette: snout, forehead, back, tail stem and tail flukes */}
        <path
          d="M207 77C204 62 186 50 164 46C148 43 132 47 118 57C104 67 86 79 68 88C58 83 43 68 27 62C37 78 48 88 58 93C45 97 31 108 22 123C40 119 57 111 68 104C88 110 113 108 137 102C161 96 184 90 198 86C204 84 208 81 207 77Z"
          fill={`url(#${rainbowId})`}
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {/* Dorsal fin */}
        <path
          d="M116 56C112 43 105 28 96 14C113 23 133 35 150 47C139 48 127 51 116 56Z"
          fill={`url(#${rainbowId})`}
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {/* Pectoral fin */}
        <g className="hero-dolphin-fin">
          <path
            d="M139 98C132 108 120 116 105 119C117 124 135 118 148 104Z"
            fill={`url(#${rainbowId})`}
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>

        {/* Soft belly highlight */}
        <path
          d="M72 102C92 107 116 104 139 98C158 93 176 88 192 85C173 91 151 97 128 101C108 105 88 105 72 102Z"
          fill={`url(#${bellyId})`}
          opacity="0.72"
        />

        {/* Eye */}
        <circle cx="180" cy="67" r="3.4" fill="#0b1b34" />
        <circle cx="181.2" cy="65.8" r="1.15" fill="#ffffff" />

        {/* Gentle smile */}
        <path
          d="M187 78C193 81 199 81 204 77"
          stroke="#0b1b34"
          strokeOpacity="0.42"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Rising bubbles in front of the snout */}
      <g className="hero-dolphin-bubbles">
        <circle
          className="hero-dolphin-bubble"
          cx="214"
          cy="62"
          r="3.2"
          fill={`url(#${bubbleId})`}
          fillOpacity="0.2"
          stroke={`url(#${bubbleId})`}
          strokeWidth="1.1"
        />
        <circle
          className="hero-dolphin-bubble"
          cx="223"
          cy="44"
          r="2.3"
          fill={`url(#${bubbleId})`}
          fillOpacity="0.18"
          stroke={`url(#${bubbleId})`}
          strokeWidth="1"
        />
        <circle
          className="hero-dolphin-bubble"
          cx="229"
          cy="27"
          r="1.6"
          fill={`url(#${bubbleId})`}
          fillOpacity="0.2"
          stroke={`url(#${bubbleId})`}
          strokeWidth="0.9"
        />
        <circle
          className="hero-dolphin-bubble"
          cx="207"
          cy="39"
          r="1.4"
          fill={`url(#${bubbleId})`}
          fillOpacity="0.18"
          stroke={`url(#${bubbleId})`}
          strokeWidth="0.9"
        />
      </g>

      {/* Expanding ripples beneath the shark */}
      <g className="hero-dolphin-ripple">
        <ellipse
          cx="120"
          cy="146"
          rx="46"
          ry="12"
          stroke={`url(#${rippleId})`}
          strokeWidth="1.6"
        />
      </g>
      <g className="hero-dolphin-ripple hero-dolphin-ripple-delayed">
        <ellipse
          cx="120"
          cy="146"
          rx="68"
          ry="18"
          stroke={`url(#${rippleId})`}
          strokeWidth="1.3"
        />
      </g>
      <ellipse
        cx="120"
        cy="146"
        rx="30"
        ry="7"
        stroke={`url(#${rippleId})`}
        strokeWidth="1.2"
        opacity="0.55"
      />

      {/* Water droplets */}
      <g className="hero-dolphin-droplets">
        <path
          d="M62 83C58 89 56 93 58 97C60 101 65 101 67 97C69 93 67 88 62 83Z"
          fill={`url(#${dropId})`}
          opacity="0.85"
        />
        <circle cx="51" cy="72" r="2.4" fill={`url(#${dropId})`} opacity="0.75" />
        <circle cx="77" cy="74" r="1.7" fill={`url(#${dropId})`} opacity="0.7" />
        <circle cx="164" cy="24" r="1.8" fill="#99f6e4" opacity="0.8" />
      </g>
    </svg>
  );
}
