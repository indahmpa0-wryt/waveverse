import { cn } from "@/lib/utils";
import type { CoverVariant } from "@/lib/types";

const palettes: Record<
  CoverVariant,
  { background: string; glow: string; accent: string }
> = {
  wave: {
    background: "linear-gradient(135deg,#06111f 0%,#0a1b33 55%,#0b1730 100%)",
    glow: "rgba(34,211,238,0.22)",
    accent: "#22d3ee",
  },
  mechanics: {
    background: "linear-gradient(135deg,#0d0a20 0%,#19143a 55%,#0f0c26 100%)",
    glow: "rgba(167,139,250,0.24)",
    accent: "#a78bfa",
  },
  optics: {
    background: "linear-gradient(135deg,#1a1205 0%,#2a1c08 55%,#140f06 100%)",
    glow: "rgba(251,191,36,0.2)",
    accent: "#fbbf24",
  },
  thermo: {
    background: "linear-gradient(135deg,#1d0b07 0%,#32150c 55%,#1a0a06 100%)",
    glow: "rgba(251,113,133,0.2)",
    accent: "#fb7185",
  },
  electromagnet: {
    background: "linear-gradient(135deg,#050f24 0%,#0a1d40 55%,#061027 100%)",
    glow: "rgba(96,165,250,0.24)",
    accent: "#60a5fa",
  },
  cosmos: {
    background: "linear-gradient(135deg,#0a0618 0%,#1c0f3a 55%,#0a0618 100%)",
    glow: "rgba(192,132,252,0.24)",
    accent: "#c084fc",
  },
};

function WaveArt() {
  return (
    <svg viewBox="0 0 400 230" className="h-full w-full" aria-hidden="true">
      <g fill="none" strokeLinecap="round">
        <path
          d="M-10 118 C 15 64, 45 64, 70 118 S 125 172 150 118 S 205 64 230 118 S 285 172 310 118 S 365 64 390 118 S 430 150 440 128"
          stroke="#22d3ee"
          strokeWidth="2.4"
          opacity="0.95"
        />
        <path
          d="M-10 132 C 15 78, 45 78, 70 132 S 125 186 150 132 S 205 78 230 132 S 285 186 310 132 S 365 78 390 132 S 430 164 440 142"
          stroke="#a78bfa"
          strokeWidth="1.8"
          opacity="0.8"
        />
        <path
          d="M-10 104 C 15 50, 45 50, 70 104 S 125 158 150 104 S 205 50 230 104 S 285 158 310 104 S 365 50 390 104 S 430 136 440 114"
          stroke="#ffffff"
          strokeWidth="1"
          opacity="0.26"
        />
        <path d="M0 178 H400" stroke="#ffffff" strokeWidth="1" opacity="0.08" />
        <path d="M0 58 H400" stroke="#ffffff" strokeWidth="1" opacity="0.06" />
        <path d="M0 148 H400" stroke="#ffffff" strokeWidth="1" opacity="0.06" />
      </g>
      <g fill="#22d3ee">
        <circle cx="70" cy="64" r="3.4" opacity="0.95" />
        <circle cx="230" cy="64" r="3.4" opacity="0.95" />
        <circle cx="390" cy="64" r="3.4" opacity="0.95" />
      </g>
      <g fill="#a78bfa" opacity="0.8">
        <circle cx="150" cy="172" r="2.6" />
        <circle cx="310" cy="172" r="2.6" />
      </g>
      <g stroke="#22d3ee" strokeWidth="1" opacity="0.55">
        <path d="M70 64 v54" strokeDasharray="3 4" />
        <path d="M150 118 v54" strokeDasharray="3 4" />
      </g>
      <text
        x="106"
        y="126"
        fill="#e2f8ff"
        fontSize="11"
        fontFamily="monospace"
        opacity="0.75"
      >
        λ
      </text>
    </svg>
  );
}

function MechanicsArt() {
  return (
    <svg viewBox="0 0 400 230" className="h-full w-full" aria-hidden="true">
      <g fill="none">
        <path
          d="M38 198 Q 200 -6 362 198"
          stroke="#a78bfa"
          strokeWidth="1.6"
          strokeDasharray="5 7"
          opacity="0.75"
        />
        <path d="M38 198 H374" stroke="#ffffff" strokeWidth="1" opacity="0.1" />
        <path d="M38 198 V34" stroke="#ffffff" strokeWidth="1" opacity="0.1" />
        <path d="M38 198 L76 156" stroke="#e9e3ff" strokeWidth="1.6" opacity="0.55" />
        <path d="M76 156 l-11 1 7 8z" fill="#e9e3ff" opacity="0.55" />
        <path d="M210 88 l0 62" stroke="#f472b6" strokeWidth="1.4" opacity="0.5" />
        <path d="M210 150 l-4 -9 h8z" fill="#f472b6" opacity="0.5" />
      </g>
      <g>
        <circle cx="210" cy="88" r="14" fill="#a78bfa" opacity="0.14" />
        <circle cx="210" cy="88" r="7" fill="#c4b5fd" />
        <circle cx="210" cy="88" r="3" fill="#ffffff" opacity="0.9" />
        <circle cx="210" cy="88" r="24" fill="none" stroke="#a78bfa" opacity="0.3" />
      </g>
      <g fill="#c4b5fd" opacity="0.8" fontFamily="monospace">
        <text x="62" y="142" fontSize="11">v₀</text>
        <text x="222" y="128" fontSize="11" fill="#f9a8d4">g</text>
        <text x="336" y="190" fontSize="10" opacity="0.55">x</text>
        <text x="46" y="46" fontSize="10" opacity="0.55">y</text>
      </g>
      <g stroke="#8b5cf6" opacity="0.14">
        <path d="M0 60 H400" />
        <path d="M0 120 H400" />
        <path d="M0 180 H400" />
      </g>
    </svg>
  );
}

function OpticsArt() {
  return (
    <svg viewBox="0 0 400 230" className="h-full w-full" aria-hidden="true">
      <g strokeLinecap="round">
        <path d="M0 118 H148" stroke="#fef3c7" strokeWidth="1.6" opacity="0.8" />
        <path d="M158 118 L242 118" stroke="#fde68a" strokeWidth="1.3" opacity="0.4" />
        <g strokeWidth="1.5">
          <path d="M244 112 L400 54" stroke="#f87171" opacity="0.85" />
          <path d="M248 118 L400 96" stroke="#fbbf24" opacity="0.85" />
          <path d="M248 122 L400 142" stroke="#34d399" opacity="0.8" />
          <path d="M244 128 L400 188" stroke="#60a5fa" opacity="0.8" />
        </g>
        <path
          d="M208 50 L272 184 H144 Z"
          fill="rgba(255,255,255,0.045)"
          stroke="#fde68a"
          strokeWidth="1.4"
          opacity="0.9"
        />
        <path d="M208 50 L208 184" stroke="#ffffff" strokeWidth="0.6" opacity="0.1" />
      </g>
      <g fill="#fef3c7">
        <circle cx="70" cy="118" r="2.4" opacity="0.8" />
        <circle cx="110" cy="118" r="2" opacity="0.6" />
      </g>
      <g fontFamily="monospace" fontSize="10" fill="#fef3c7" opacity="0.6">
        <text x="18" y="108">cahaya putih</text>
        <text x="318" y="46">merah</text>
        <text x="318" y="192">biru</text>
      </g>
      <g stroke="#fbbf24" opacity="0.08">
        <circle cx="208" cy="118" r="86" fill="none" />
        <circle cx="208" cy="118" r="112" fill="none" />
      </g>
    </svg>
  );
}

function ThermoArt() {
  return (
    <svg viewBox="0 0 400 230" className="h-full w-full" aria-hidden="true">
      <g fill="none" strokeLinecap="round">
        <path
          d="M300 40 V166 a16 16 0 0 0 32 0 V40 a16 16 0 0 0 -32 0 Z"
          stroke="#fecdd3"
          strokeWidth="1.4"
          opacity="0.45"
        />
        <path d="M310 164 V92 a6 6 0 0 1 12 0 V164 a6 6 0 0 1 -12 0Z" fill="#fb7185" opacity="0.8" stroke="none" />
        <g stroke="#fb7185" strokeWidth="1.3" opacity="0.5">
          <path d="M90 150 c -16 -22 16 -30 0 -52 c -12 -17 8 -27 0 -44" />
          <path d="M126 158 c -16 -22 16 -30 0 -52 c -12 -17 8 -27 0 -44" opacity="0.65" />
          <path d="M162 166 c -16 -22 16 -30 0 -52 c -12 -17 8 -27 0 -44" opacity="0.45" />
        </g>
        <path d="M40 186 H360" stroke="#ffffff" strokeWidth="1" opacity="0.1" />
        <g stroke="#ffffff" opacity="0.09">
          <path d="M40 120 H360" />
          <path d="M40 60 H360" />
        </g>
      </g>
      <g>
        <circle cx="228" cy="96" r="34" fill="#fb7185" opacity="0.08" />
        <circle cx="228" cy="96" r="22" fill="#fb7185" opacity="0.1" />
        <circle cx="228" cy="96" r="10" fill="#fda4af" opacity="0.75" />
      </g>
      <g fontFamily="monospace" fontSize="10" fill="#fecdd3" opacity="0.55">
        <text x="40" y="204">Q = mcΔT</text>
        <text x="300" y="204">suhu naik</text>
      </g>
    </svg>
  );
}

function ElectromagnetArt() {
  return (
    <svg viewBox="0 0 400 230" className="h-full w-full" aria-hidden="true">
      <g fill="none">
        <ellipse cx="200" cy="115" rx="150" ry="58" stroke="#60a5fa" opacity="0.35" />
        <ellipse cx="200" cy="115" rx="112" ry="38" stroke="#93c5fd" opacity="0.28" />
        <ellipse cx="200" cy="115" rx="74" ry="22" stroke="#bfdbfe" opacity="0.22" />
        <path d="M50 115 H350" stroke="#ffffff" strokeWidth="1" opacity="0.12" strokeDasharray="4 6" />
        <path d="M200 60 V170" stroke="#ffffff" strokeWidth="1" opacity="0.08" />
      </g>
      <g>
        <circle cx="200" cy="115" r="26" fill="#1d4ed8" opacity="0.2" />
        <circle cx="200" cy="115" r="14" fill="#60a5fa" opacity="0.2" />
        <circle cx="200" cy="115" r="5" fill="#dbeafe" />
        <circle cx="80" cy="78" r="10" fill="#60a5fa" opacity="0.75" />
        <text x="77" y="82" fontSize="11" fill="#04111f" fontFamily="sans-serif">+</text>
        <circle cx="330" cy="162" r="10" fill="#f472b6" opacity="0.75" />
        <text x="327" y="166" fontSize="12" fill="#1a0611" fontFamily="sans-serif">−</text>
      </g>
      <g stroke="#93c5fd" opacity="0.35" strokeWidth="1">
        <path d="M90 78 l-20 -12" />
        <path d="M340 150 l24 12" />
      </g>
      <g fontFamily="monospace" fontSize="10" fill="#bfdbfe" opacity="0.5">
        <text x="40" y="204">F = qv × B</text>
        <text x="300" y="62">medan magnet</text>
      </g>
    </svg>
  );
}

function CosmosArt() {
  return (
    <svg viewBox="0 0 400 230" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke="#c084fc" opacity="0.5">
        <ellipse cx="200" cy="115" rx="130" ry="50" />
        <ellipse cx="200" cy="115" rx="90" ry="34" opacity="0.7" transform="rotate(24 200 115)" />
        <ellipse cx="200" cy="115" rx="60" ry="22" opacity="0.5" transform="rotate(-20 200 115)" />
      </g>
      <circle cx="200" cy="115" r="15" fill="#c084fc" opacity="0.25" />
      <circle cx="200" cy="115" r="6" fill="#e9d5ff" />
      <circle cx="318" cy="96" r="4" fill="#67e8f9" />
      <circle cx="130" cy="148" r="3" fill="#f0abfc" />
      <g fill="#e9d5ff" opacity="0.6">
        <circle cx="70" cy="50" r="1.5" />
        <circle cx="340" cy="60" r="1.2" />
        <circle cx="90" cy="190" r="1.4" />
        <circle cx="300" cy="190" r="1" />
      </g>
    </svg>
  );
}

const artMap: Record<CoverVariant, () => React.ReactNode> = {
  wave: WaveArt,
  mechanics: MechanicsArt,
  optics: OpticsArt,
  thermo: ThermoArt,
  electromagnet: ElectromagnetArt,
  cosmos: CosmosArt,
};

export function MaterialCover({
  variant,
  className,
}: {
  variant: CoverVariant;
  className?: string;
}) {
  const palette = palettes[variant];
  const Art = artMap[variant];

  return (
    <div
      className={cn(
        "relative isolate h-full w-full overflow-hidden",
        className,
      )}
      style={{ background: palette.background }}
    >
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.045) 1px,transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(circle at 50% 45%, black, transparent 82%)",
        }}
      />
      <div
        className="absolute -right-12 -top-16 size-56 rounded-full blur-3xl"
        style={{ background: palette.glow }}
      />
      <div
        className="absolute -bottom-20 left-6 size-48 rounded-full blur-3xl opacity-70"
        style={{ background: palette.glow }}
      />
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.045]">
        <Art />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(3,7,18,0.72),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.06]" />
    </div>
  );
}
