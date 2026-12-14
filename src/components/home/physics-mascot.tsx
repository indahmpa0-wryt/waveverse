import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Maskot "Fisika Indah" — roh gelombang air mungil bergaya 3D. Tubuhnya berupa
 * aliran ombak yang melengkung lembut dengan crest yang berputar, mata besar
 * berkilau, senyum manis, efek transparan, percikan air, dan cahaya lembut.
 * Palet: biru pastel, turquoise, putih, dengan aksen emerald.
 */

type DropProps = {
  x: number;
  y: number;
  scale?: number;
  delay?: string;
  className?: string;
  style?: CSSProperties;
};

function WaterDrop({ x, y, scale = 1, delay, className, style }: DropProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g
        className={cn("mascot-float", className)}
        style={{ animationDelay: delay, ...style }}
      >
        <path
          d="M0 0 C-3.4 5.4 -2.8 9.6 0 9.6 C2.8 9.6 3.4 5.4 0 0 Z"
          fill="url(#mascot-drop)"
          stroke="#EAFEFF"
          strokeOpacity="0.6"
          strokeWidth="0.6"
        />
        <circle cx="-1.1" cy="6.4" r="1.2" fill="#FFFFFF" opacity="0.75" />
      </g>
    </g>
  );
}

export function PhysicsMascot({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={cn("mascot select-none", className)}
      role="img"
      aria-label="Maskot Fisika Indah: roh gelombang air mungil berwarna biru pastel dan turquoise dengan mata besar berkilau, senyum manis, percikan air, dan aksen emerald"
    >
      <defs>
        <radialGradient id="mascot-bg" cx="36%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#F4FFFD" />
          <stop offset="50%" stopColor="#C9F8EE" />
          <stop offset="100%" stopColor="#86E7D4" />
        </radialGradient>
        <radialGradient id="mascot-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#B9F7FF" stopOpacity="0.9" />
          <stop offset="52%" stopColor="#7DEBFF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#7DEBFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mascot-emerald-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mascot-water" cx="34%" cy="22%" r="86%">
          <stop offset="0%" stopColor="#F4FEFF" />
          <stop offset="24%" stopColor="#D2F8FF" />
          <stop offset="52%" stopColor="#8FE9F6" />
          <stop offset="78%" stopColor="#4FC9DF" />
          <stop offset="100%" stopColor="#2A9DB6" />
        </radialGradient>
        <linearGradient id="mascot-crest" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#F0FEFF" />
          <stop offset="46%" stopColor="#A8F2FB" />
          <stop offset="100%" stopColor="#55D3E6" />
        </linearGradient>
        <linearGradient id="mascot-drop" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#EAFEFF" />
          <stop offset="55%" stopColor="#8FE9F6" />
          <stop offset="100%" stopColor="#3FB8D4" />
        </linearGradient>
        <linearGradient id="mascot-orbit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5FE3D1" />
          <stop offset="50%" stopColor="#7DEBFF" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
        <linearGradient id="mascot-iris" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B5A6B" />
          <stop offset="55%" stopColor="#1FA7B8" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
        <clipPath id="mascot-clip">
          <circle cx="120" cy="120" r="118" />
        </clipPath>
      </defs>

      <circle cx="120" cy="120" r="118" fill="url(#mascot-bg)" />
      <circle
        cx="120"
        cy="120"
        r="118"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      <g clipPath="url(#mascot-clip)">
        <ellipse cx="120" cy="128" rx="94" ry="98" fill="url(#mascot-glow)" />
        <ellipse cx="120" cy="206" rx="74" ry="26" fill="url(#mascot-emerald-glow)" />

        {/* orbit + elektron tetes air */}
        <g className="mascot-orbit" style={{ transformOrigin: "120px 130px" }}>
          <ellipse
            cx="120"
            cy="130"
            rx="98"
            ry="36"
            transform="rotate(-16 120 130)"
            fill="none"
            stroke="url(#mascot-orbit)"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="2 7"
          />
          <circle cx="212" cy="100" r="3.2" fill="#34D399" />
          <circle cx="28" cy="160" r="2.8" fill="#7DEBFF" />
        </g>

        {/* kilau */}
        <g className="mascot-twinkle" style={{ animationDelay: "0s" }}>
          <path
            d="M54 62 l2.4 6.6 6.6 2.4 -6.6 2.4 -2.4 6.6 -2.4 -6.6 -6.6 -2.4 6.6 -2.4 z"
            fill="#FFFFFF"
            opacity="0.85"
          />
        </g>
        <g className="mascot-twinkle" style={{ animationDelay: "1.4s" }}>
          <path
            d="M190 78 l1.9 5.2 5.2 1.9 -5.2 1.9 -1.9 5.2 -1.9 -5.2 -5.2 -1.9 5.2 -1.9 z"
            fill="#6EE7B7"
            opacity="0.85"
          />
        </g>
        <g className="mascot-twinkle" style={{ animationDelay: "2.6s" }}>
          <path
            d="M48 172 l1.7 4.6 4.6 1.7 -4.6 1.7 -1.7 4.6 -1.7 -4.6 -4.6 -1.7 4.6 -1.7 z"
            fill="#A8F4FF"
            opacity="0.8"
          />
        </g>

        {/* pijakan air + riak */}
        <ellipse cx="120" cy="212" rx="58" ry="10" fill="#0E7C8C" opacity="0.16" />
        <ellipse
          cx="120"
          cy="212"
          rx="58"
          ry="10"
          fill="none"
          stroke="#EAFEFF"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        <ellipse
          cx="120"
          cy="214"
          rx="40"
          ry="5.5"
          fill="none"
          stroke="#7DEBFF"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        <g transform="translate(120 150) scale(1.04) translate(-120 -150)">
          <g className="mascot-bob">
            {/* bayangan dalam tubuh */}
            <ellipse cx="120" cy="198" rx="42" ry="16" fill="#0B5C6B" opacity="0.16" />

            {/* tubuh air */}
            <path
              d="M120 72 C148 72 168 92 170 120 C172 146 162 170 150 186 C160 194 164 204 156 210 C148 216 138 210 132 204 C126 212 114 212 108 204 C102 210 92 216 84 210 C76 204 80 194 90 186 C78 170 68 146 70 120 C72 92 92 72 120 72 Z"
              fill="url(#mascot-water)"
              stroke="#EAFEFF"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />

            {/* cahaya perut + transparansi */}
            <ellipse cx="120" cy="170" rx="30" ry="24" fill="#FFFFFF" opacity="0.13" />
            <ellipse cx="112" cy="184" rx="12" ry="6" fill="#EAFEFF" opacity="0.22" />
            <ellipse cx="136" cy="188" rx="9" ry="4.5" fill="#EAFEFF" opacity="0.18" />

            {/* kilau 3D */}
            <ellipse
              cx="98"
              cy="106"
              rx="19"
              ry="12"
              transform="rotate(-28 98 106)"
              fill="#FFFFFF"
              opacity="0.55"
            />
            <ellipse
              cx="86"
              cy="126"
              rx="5.5"
              ry="9"
              transform="rotate(-18 86 126)"
              fill="#FFFFFF"
              opacity="0.35"
            />
            <ellipse
              cx="152"
              cy="192"
              rx="12"
              ry="5"
              transform="rotate(-14 152 192)"
              fill="#EAFEFF"
              opacity="0.28"
            />

            {/* gelembung kecil di dalam tubuh */}
            <circle cx="102" cy="172" r="2.6" fill="#FFFFFF" opacity="0.4" />
            <circle cx="103" cy="171" r="0.9" fill="#FFFFFF" opacity="0.8" />
            <circle cx="142" cy="180" r="2" fill="#FFFFFF" opacity="0.35" />
            <circle cx="110" cy="190" r="1.6" fill="#FFFFFF" opacity="0.3" />

            {/* crest ombak yang melengkung */}
            <g className="mascot-sway" style={{ transformOrigin: "120px 128px" }}>
              <path
                d="M90 116 C90 95 103 80 122 78 C142 76 158 86 166 100 C169 106 167 113 161 116 C155 118 151 113 152 108 C153 103 158 101 162 104 C160 94 149 88 136 88 C121 88 108 96 102 109 C99 116 100 123 104 127 C96 125 91 121 90 116 Z"
                fill="#FFFFFF"
                opacity="0.18"
              />
              <path
                d="M84 118 C84 92 100 74 122 72 C146 70 166 82 174 100 C180 113 176 126 165 130 C155 133 147 126 149 116 C150 108 157 104 163 108 C160 94 147 86 132 86 C115 86 101 95 95 110 C91 121 94 131 101 136 C89 133 83 127 84 118 Z"
                fill="url(#mascot-crest)"
                stroke="#F4FEFF"
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <path
                d="M170 100 C175 109 171 120 162 122 C154 124 148 118 150 110 C152 103 159 100 164 104 C168 107 168 113 163 115"
                stroke="#FFFFFF"
                strokeOpacity="0.8"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M90 106 C93 88 106 77 122 75"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* wajah */}
            <g className="mascot-eyes" style={{ transformOrigin: "120px 144px" }}>
              <ellipse cx="104" cy="144" rx="7.4" ry="9.2" fill="#083D4A" />
              <ellipse cx="136" cy="144" rx="7.4" ry="9.2" fill="#083D4A" />
              <ellipse cx="104" cy="145" rx="5.4" ry="6.8" fill="url(#mascot-iris)" />
              <ellipse cx="136" cy="145" rx="5.4" ry="6.8" fill="url(#mascot-iris)" />
              <ellipse cx="104" cy="146" rx="2.5" ry="3.5" fill="#062E38" />
              <ellipse cx="136" cy="146" rx="2.5" ry="3.5" fill="#062E38" />
              <circle cx="101.6" cy="140.5" r="2.5" fill="#FFFFFF" />
              <circle cx="133.6" cy="140.5" r="2.5" fill="#FFFFFF" />
              <circle cx="106.6" cy="149.4" r="1.1" fill="#FFFFFF" opacity="0.9" />
              <circle cx="138.6" cy="149.4" r="1.1" fill="#FFFFFF" opacity="0.9" />
              <path
                d="M96.6 137.6 C99 134 105 132.8 108.8 135.4"
                stroke="#062E38"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M143.4 137.6 C141 134 135 132.8 131.2 135.4"
                stroke="#062E38"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M98.6 152.6 C101 154.2 104.4 154.2 106.8 152.6"
                stroke="#7DEBFF"
                strokeWidth="1.1"
                strokeLinecap="round"
                fill="none"
                opacity="0.5"
              />
              <path
                d="M133.2 152.6 C135.6 154.2 139 154.2 141.4 152.6"
                stroke="#7DEBFF"
                strokeWidth="1.1"
                strokeLinecap="round"
                fill="none"
                opacity="0.5"
              />
            </g>

            {/* alis lembut */}
            <path
              d="M97 130.6 C101 128.4 107 128.6 110.6 131"
              stroke="#1B7284"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M143 130.6 C139 128.4 133 128.6 129.4 131"
              stroke="#1B7284"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />

            {/* pipi + hidung */}
            <ellipse cx="94" cy="155" rx="6.2" ry="3.4" fill="#FFB3C1" opacity="0.35" />
            <ellipse cx="146" cy="155" rx="6.2" ry="3.4" fill="#FFB3C1" opacity="0.35" />
            <path
              d="M118.6 153 C120 154.6 121.4 154.6 122.8 153"
              stroke="#1E8FA8"
              strokeWidth="1.3"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />

            {/* senyum manis */}
            <path
              d="M109 160 C112 168 128 168 131 160 C126 162 114 162 109 160 Z"
              fill="#0A4C59"
            />
            <path
              d="M113.6 163.6 C116.4 165.2 123.6 165.2 126.4 163.6"
              stroke="#FF9FB0"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M112 159.6 C116 161.4 124 161.4 128 159.6"
              stroke="#EAFEFF"
              strokeWidth="0.9"
              strokeLinecap="round"
              fill="none"
              opacity="0.6"
            />
            <circle cx="118" cy="165.2" r="0.8" fill="#FFFFFF" opacity="0.5" />
          </g>
        </g>

        {/* percikan air di sekitar tubuh */}
        <WaterDrop x={60} y={84} scale={1.15} delay="0.2s" />
        <WaterDrop x={182} y={78} scale={0.85} delay="1.1s" />
        <WaterDrop x={188} y={146} scale={0.7} delay="1.8s" />
        <WaterDrop x={52} y={150} scale={0.8} delay="0.7s" />
        <WaterDrop x={150} y={58} scale={0.55} delay="1.5s" />
        <WaterDrop x={74} y={192} scale={0.5} delay="2.2s" />
        <WaterDrop x={166} y={196} scale={0.6} delay="0.9s" />
        <circle cx="72" cy="108" r="2.2" fill="#EAFEFF" opacity="0.7" />
        <circle cx="176" cy="118" r="1.8" fill="#A8F4FF" opacity="0.7" />
        <circle cx="64" cy="176" r="1.6" fill="#7DEBFF" opacity="0.6" />
        <circle cx="180" cy="172" r="2" fill="#6EE7B7" opacity="0.55" />
        <circle cx="120" cy="46" r="1.6" fill="#FFFFFF" opacity="0.7" />
      </g>
    </svg>
  );
}
