import type { ReactNode } from "react";
import {
  Arrow,
  Backdrop,
  DoubleArrow,
  Glow,
  PALETTES,
  Pill,
  Sparkle,
  Txt,
  type SceneFn,
} from "./kit";

const P = PALETTES.astronomi;
const C1 = "#a5b4fc";
const C2 = "#c4b5fd";
const GOLD = "#fbbf24";
const PALE = "#fde68a";
const CYAN = "#67e8f9";
const ROSE = "#fb7185";
const MUTE = "#9aa6c8";
const WHITE = "#eef2ff";

function Frame({ uid, children }: { uid: string; children: ReactNode }) {
  return (
    <>
      <Backdrop uid={uid} {...P} />
      {children}
    </>
  );
}

function wavePath(
  x0: number,
  x1: number,
  y: number,
  amp: number,
  cycles: number,
  steps = 72,
) {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const px = x0 + (x1 - x0) * t;
    const py = y - Math.sin(t * cycles * Math.PI * 2) * amp;
    pts.push(`${i === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return pts.join(" ");
}

export const asteroidScene: SceneFn = (uid) => {
  const rocks = Array.from({ length: 12 }).map((_, i) => {
    const t = i / 11;
    const x = 98 + t * 104 + (i % 2 === 0 ? -5 : 5);
    const y = 56 + t * 68 + Math.sin(t * Math.PI) * 8 + (i % 3 === 0 ? -7 : 5);
    const r = 3.4 + ((i * 7) % 5) * 0.7;
    const pts = Array.from({ length: 6 })
      .map((__, k) => {
        const a = (k / 6) * Math.PI * 2 + i;
        const rr = r * (k % 2 === 0 ? 1.15 : 0.85);
        return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
      })
      .join(" ");
    return (
      <polygon
        key={i}
        points={pts}
        fill={i % 3 === 0 ? "#fcd34d" : i % 3 === 1 ? "#cbd5e1" : "#a5b4fc"}
        opacity={0.75 + (i % 3) * 0.08}
      />
    );
  });
  return (
    <Frame uid={uid}>
      <Glow uid={uid} cx={52} cy={122} r={38} color="#fb923c" opacity={0.32} />
      <Glow uid={uid} cx={272} cy={86} r={56} color="#f59e0b" opacity={0.26} />
      <circle cx="54" cy="122" r="17" fill="#c2410c" />
      <circle cx="49" cy="117" r="4" fill="#fdba74" opacity="0.65" />
      <circle cx="61" cy="128" r="3" fill="#7c2d12" opacity="0.6" />
      <clipPath id={`${uid}-jup`}>
        <circle cx="272" cy="86" r="32" />
      </clipPath>
      <circle cx="272" cy="86" r="32" fill="#e2a56b" />
      <g clipPath={`url(#${uid}-jup)`}>
        <rect x="238" y="62" width="68" height="9" fill="#c2855a" opacity="0.75" />
        <rect x="238" y="80" width="68" height="8" fill="#f5d0a9" opacity="0.6" />
        <rect x="238" y="96" width="68" height="10" fill="#b97a52" opacity="0.7" />
        <circle cx="282" cy="92" r="5" fill="#d97706" opacity="0.7" />
      </g>
      <Txt x={54} y={154} fill="#fdba74" size={10} weight={700}>
        Mars
      </Txt>
      <Txt x={272} y={134} fill="#fde68a" size={10} weight={700}>
        Jupiter
      </Txt>
      <Txt x={160} y={24} fill={WHITE} size={10.5} weight={700}>
        sabuk asteroid di antara Mars dan Jupiter
      </Txt>
      {rocks}
      <Pill x={104} y={150} w={112} label="batu langit" color={C1} h={20} size={9} />
      <path
        d="M150 54 Q168 84 170 134"
        fill="none"
        stroke={C1}
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity="0.35"
      />
    </Frame>
  );
};

export const atmosphereScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={96} r={130} color={CYAN} opacity={0.2} />
    <circle cx="160" cy="236" r="162" fill="none" stroke={C1} strokeWidth="3" strokeDasharray="4 7" opacity="0.35" />
    <circle cx="160" cy="236" r="152" fill="none" stroke={CYAN} strokeWidth="10" opacity="0.2" />
    <circle cx="160" cy="236" r="149" fill="none" stroke={CYAN} strokeWidth="2.4" opacity="0.65" />
    <circle cx="160" cy="236" r="140" fill="#0e7490" />
    <clipPath id={`${uid}-earth`}>
      <circle cx="160" cy="236" r="140" />
    </clipPath>
    <g clipPath={`url(#${uid}-earth)`}>
      <path
        d="M74 128 q18 -22 48 -12 q22 8 16 28 q-8 22 -34 20 q-8 16 -30 8 q-18 -18 0 -44 z"
        fill="#34d399"
        opacity="0.75"
      />
      <path
        d="M196 116 q34 -8 54 16 q16 22 2 40 q-20 12 -42 -2 q-10 -18 -28 -20 q-10 -22 14 -34 z"
        fill="#22c55e"
        opacity="0.65"
      />
      <path
        d="M136 154 q24 -12 36 4 q10 14 -8 22 q-22 4 -32 -8 q-4 -10 4 -18 z"
        fill="#34d399"
        opacity="0.5"
      />
      <path d="M88 172 q40 -14 82 -2 q44 12 86 -4" fill="none" stroke="#ffffff" strokeWidth="5" opacity="0.16" strokeLinecap="round" />
      <path d="M56 144 q34 -12 62 -4" fill="none" stroke="#ffffff" strokeWidth="4" opacity="0.14" strokeLinecap="round" />
    </g>
    <Txt x={160} y={24} fill={WHITE} size={10.5} weight={700}>
      atmosfer = lapisan gas pelindung Bumi
    </Txt>
    <Pill x={112} y={34} w={96} label="atmosfer" color={CYAN} h={20} size={9.5} />
    <Arrow x1={112} y1={62} x2={76} y2={84} color={CYAN} width={1.6} />
    <Txt x={58} y={98} fill={CYAN} size={9} anchor="middle">
      ozon
    </Txt>
    <Arrow x1={208} y1={62} x2={244} y2={84} color={C1} width={1.6} />
    <Txt x={264} y={98} fill={C1} size={9} anchor="middle">
      tekanan udara
    </Txt>
    <Txt x={160} y={150} fill={WHITE} size={12} weight={700} opacity={0.92}>
      Bumi
    </Txt>
    <Txt x={160} y={168} fill="#d1fae5" size={8.5} opacity={0.85}>
      nitrogen ± 78% · oksigen ± 21%
    </Txt>
  </Frame>
);

export const starScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={108} cy={84} r={88} color={GOLD} opacity={0.45} />
    <Glow uid={uid} cx={108} cy={84} r={54} color="#fff7ed" opacity={0.35} />
    {Array.from({ length: 16 }).map((_, i) => {
      const a = (i / 16) * Math.PI * 2;
      const long = i % 2 === 0;
      const r1 = 44;
      const r2 = long ? 60 : 52;
      return (
        <line
          key={i}
          x1={108 + Math.cos(a) * r1}
          y1={84 + Math.sin(a) * r1}
          x2={108 + Math.cos(a) * r2}
          y2={84 + Math.sin(a) * r2}
          stroke={GOLD}
          strokeWidth={long ? 2.4 : 1.6}
          strokeLinecap="round"
          opacity={0.75}
        />
      );
    })}
    <circle cx="108" cy="84" r="38" fill={GOLD} />
    <circle cx="108" cy="84" r="38" fill="none" stroke="#fef3c7" strokeWidth="2" opacity="0.6" />
    <circle cx="96" cy="72" r="10" fill="#fef3c7" opacity="0.55" />
    <circle cx="118" cy="98" r="5" fill="#f97316" opacity="0.4" />
    <Txt x={108} y={148} fill={PALE} size={11} weight={700}>
      Matahari
    </Txt>
    <Txt x={108} y={162} fill={MUTE} size={8.5}>
      bintang terdekat ke Bumi
    </Txt>
    <rect x="178" y="46" width="122" height="78" rx="14" fill="#0d1436" stroke={C1} strokeOpacity="0.35" />
    <Txt x={239} y={68} fill={CYAN} size={10.5} weight={700}>
      fusi nuklir
    </Txt>
    <Txt x={239} y={84} fill={MUTE} size={8.5}>
      hidrogen → helium
    </Txt>
    <Txt x={239} y={98} fill={GOLD} size={9} weight={700}>
      melepas energi besar
    </Txt>
    <Sparkle x={200} y={112} r={4} color={PALE} />
    <Sparkle x={278} y={112} r={4} color={PALE} />
    <Txt x={239} y={140} fill={WHITE} size={9}>
      memancarkan cahaya sendiri
    </Txt>
    <Pill x={196} y={152} w={86} label="bintang" color={GOLD} h={18} size={9} />
  </Frame>
);

export const moonScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={40} cy={46} r={54} color={GOLD} opacity={0.4} />
    <Glow uid={uid} cx={208} cy={86} r={76} color={C1} opacity={0.22} />
    <circle cx="40" cy="46" r="16" fill={GOLD} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={40 + Math.cos(a) * 20}
          y1={46 + Math.sin(a) * 20}
          x2={40 + Math.cos(a) * 26}
          y2={46 + Math.sin(a) * 26}
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.8"
        />
      );
    })}
    <Txt x={40} y={86} fill={PALE} size={9.5} weight={700}>
      Matahari
    </Txt>
    <Arrow x1={72} y1={62} x2={144} y2={52} color={PALE} width={1.6} dash="4 4" />
    <Arrow x1={72} y1={78} x2={144} y2={92} color={PALE} width={1.6} dash="4 4" />
    <clipPath id={`${uid}-moon`}>
      <circle cx="208" cy="86" r="46" />
    </clipPath>
    <circle cx="208" cy="86" r="46" fill="#94a3b8" />
    <g clipPath={`url(#${uid}-moon)`}>
      <circle cx="190" cy="74" r="7" fill="#64748b" />
      <circle cx="180" cy="98" r="4.5" fill="#64748b" />
      <circle cx="200" cy="110" r="3.5" fill="#64748b" />
      <circle cx="198" cy="58" r="3" fill="#64748b" />
      <circle cx="222" cy="86" r="46" fill="#0f172a" opacity="0.84" />
    </g>
    <circle cx="208" cy="86" r="46" fill="none" stroke={C1} strokeWidth="1.6" opacity="0.5" />
    <Txt x={208} y={150} fill={WHITE} size={11} weight={700}>
      Bulan
    </Txt>
    <Txt x={208} y={164} fill={MUTE} size={8.5}>
      satelit alami Bumi
    </Txt>
    <Txt x={160} y={24} fill={WHITE} size={10.5} weight={700}>
      cahaya Bulan adalah pantulan cahaya Matahari
    </Txt>
    <Pill x={58} y={122} w={112} label="memantulkan cahaya" color={C1} h={20} size={8.5} />
  </Frame>
);

function PhaseMoon({
  cx,
  cy,
  variant,
}: {
  cx: number;
  cy: number;
  variant:
    | "new"
    | "waxing-crescent"
    | "first-quarter"
    | "waxing-gibbous"
    | "full"
    | "waning-gibbous"
    | "last-quarter"
    | "waning-crescent";
}) {
  const r = 15;
  const dark = "#18203f";
  const light = "#fde68a";
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={dark} stroke={C1} strokeOpacity="0.55" strokeWidth="1.4" />
      {variant === "full" && <circle cx={cx} cy={cy} r={r} fill={light} />}
      {variant === "waxing-gibbous" && (
        <>
          <circle cx={cx} cy={cy} r={r} fill={light} />
          <circle cx={cx - 10} cy={cy} r={r} fill={dark} />
        </>
      )}
      {variant === "waning-gibbous" && (
        <>
          <circle cx={cx} cy={cy} r={r} fill={light} />
          <circle cx={cx + 10} cy={cy} r={r} fill={dark} />
        </>
      )}
      {variant === "first-quarter" && (
        <path d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`} fill={light} />
      )}
      {variant === "last-quarter" && (
        <path d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`} fill={light} />
      )}
      {variant === "waxing-crescent" && (
        <>
          <circle cx={cx} cy={cy} r={r} fill={light} />
          <circle cx={cx - 6} cy={cy} r={r} fill={dark} />
        </>
      )}
      {variant === "waning-crescent" && (
        <>
          <circle cx={cx} cy={cy} r={r} fill={light} />
          <circle cx={cx + 6} cy={cy} r={r} fill={dark} />
        </>
      )}
    </g>
  );
}

export const moonPhaseScene: SceneFn = (uid) => {
  const phases: Array<{
    x: number;
    label: string;
    variant: Parameters<typeof PhaseMoon>[0]["variant"];
  }> = [
    { x: 52, label: "bulan baru", variant: "new" },
    { x: 124, label: "sabit awal", variant: "waxing-crescent" },
    { x: 196, label: "setengah", variant: "first-quarter" },
    { x: 268, label: "cembung", variant: "waxing-gibbous" },
  ];
  const phasesBottom: Array<{
    x: number;
    label: string;
    variant: Parameters<typeof PhaseMoon>[0]["variant"];
  }> = [
    { x: 52, label: "purnama", variant: "full" },
    { x: 124, label: "cembung akhir", variant: "waning-gibbous" },
    { x: 196, label: "setengah", variant: "last-quarter" },
    { x: 268, label: "sabit akhir", variant: "waning-crescent" },
  ];
  return (
    <Frame uid={uid}>
      <Glow uid={uid} cx={160} cy={86} r={92} color={C1} opacity={0.16} />
      <Txt x={160} y={26} fill={WHITE} size={10.5} weight={700}>
        fase Bulan dilihat dari Bumi
      </Txt>
      {phases.map((item) => (
        <g key={item.label}>
          <PhaseMoon cx={item.x} cy={56} variant={item.variant} />
          <Txt x={item.x} y={84} fill={MUTE} size={8} weight={600}>
            {item.label}
          </Txt>
        </g>
      ))}
      {phasesBottom.map((item) => (
        <g key={item.label}>
          <PhaseMoon cx={item.x} cy={110} variant={item.variant} />
          <Txt x={item.x} y={137} fill={MUTE} size={8} weight={600}>
            {item.label}
          </Txt>
        </g>
      ))}
      <Pill x={92} y={150} w={136} label="satu siklus ≈ 29,5 hari" color={GOLD} h={20} size={8.5} />
    </Frame>
  );
};

function spiralArm(
  cx: number,
  cy: number,
  rotation: number,
  turns: number,
  maxR: number,
  tilt: number,
) {
  const pts: string[] = [];
  const steps = 44;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const theta = rotation + t * turns * Math.PI * 2;
    const r = 5 + t * maxR;
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r * tilt;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export const galaxyScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={86} r={86} color={C2} opacity={0.24} />
    <ellipse cx="160" cy="86" rx="122" ry="44" fill="#1b2461" opacity="0.35" transform="rotate(-10 160 86)" />
    <g transform="rotate(-10 160 86)">
      <path d={spiralArm(160, 86, 0, 0.82, 108, 0.4)} fill="none" stroke={C1} strokeWidth="5" strokeLinecap="round" opacity="0.3" />
      <path d={spiralArm(160, 86, (2 * Math.PI) / 3, 0.82, 108, 0.4)} fill="none" stroke={C2} strokeWidth="5" strokeLinecap="round" opacity="0.28" />
      <path d={spiralArm(160, 86, (4 * Math.PI) / 3, 0.82, 108, 0.4)} fill="none" stroke="#f9a8d4" strokeWidth="5" strokeLinecap="round" opacity="0.24" />
      <path d={spiralArm(160, 86, 0, 0.82, 108, 0.4)} fill="none" stroke="#e0e7ff" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
      <path d={spiralArm(160, 86, (2 * Math.PI) / 3, 0.82, 108, 0.4)} fill="none" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
      <path d={spiralArm(160, 86, (4 * Math.PI) / 3, 0.82, 108, 0.4)} fill="none" stroke="#fbcfe8" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
    </g>
    <Glow uid={uid} cx={160} cy={86} r={46} color={GOLD} opacity={0.6} />
    <ellipse cx="160" cy="86" rx="22" ry="11" fill={PALE} opacity="0.85" transform="rotate(-10 160 86)" />
    <ellipse cx="160" cy="86" rx="11" ry="6" fill="#fffbeb" transform="rotate(-10 160 86)" />
    {[
      [96, 62],
      [226, 64],
      [88, 106],
      [236, 104],
      [130, 52],
      [198, 118],
      [62, 84],
      [258, 88],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={1.6} fill="#ffffff" opacity="0.8" />
    ))}
    <Txt x={160} y={26} fill={WHITE} size={10.5} weight={700}>
      galaksi = kumpulan miliaran bintang
    </Txt>
    <Txt x={62} y={150} fill={PALE} size={10} weight={700}>
      Bimasakti
    </Txt>
    <Txt x={62} y={163} fill={MUTE} size={8}>
      galaksi spiral
    </Txt>
    <line x1="102" y1="146" x2="152" y2="106" stroke={PALE} strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
    <Pill x={186} y={146} w={114} label="terikat gravitasi" color={C1} h={20} size={8.5} />
  </Frame>
);

export const eclipseScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={40} cy={90} r={64} color={GOLD} opacity={0.42} />
    <Glow uid={uid} cx={160} cy={90} r={50} color={CYAN} opacity={0.24} />
    <circle cx="40" cy="90" r="24" fill={GOLD} />
    <circle cx="40" cy="90" r="24" fill="none" stroke="#fef3c7" strokeWidth="1.6" opacity="0.55" />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={40 + Math.cos(a) * 28}
          y1={90 + Math.sin(a) * 28}
          x2={40 + Math.cos(a) * 35}
          y2={90 + Math.sin(a) * 35}
          stroke={GOLD}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.75"
        />
      );
    })}
    <polygon points="64,78 160,66 286,86 286,94 160,114 64,102" fill="#fff7ed" opacity="0.09" />
    <line x1="68" y1="78" x2="158" y2="66" stroke={PALE} strokeWidth="1.2" strokeDasharray="5 5" opacity="0.55" />
    <line x1="68" y1="102" x2="158" y2="114" stroke={PALE} strokeWidth="1.2" strokeDasharray="5 5" opacity="0.55" />
    <polygon points="160,64 286,86 286,94 160,116" fill="#020617" opacity="0.78" />
    <polygon points="160,64 286,86 286,94 160,116" fill="none" stroke={C1} strokeWidth="1" strokeOpacity="0.35" />
    <circle cx="160" cy="90" r="24" fill="#2563eb" />
    <path d="M144 78 q12 -10 26 0 q10 10 -2 16 q-16 6 -24 -16 z" fill="#34d399" opacity="0.7" />
    <path d="M158 96 q14 -4 22 8 q-8 12 -22 6 q-8 -8 0 -14 z" fill="#34d399" opacity="0.6" />
    <circle cx="246" cy="90" r="10" fill="#f87171" />
    <circle cx="243" cy="87" r="3" fill="#fecaca" opacity="0.7" />
    <circle cx="250" cy="94" r="2" fill="#b91c1c" opacity="0.6" />
    <Txt x={40} y={138} fill={PALE} size={10} weight={700}>
      Matahari
    </Txt>
    <Txt x={160} y={138} fill="#7dd3fc" size={10} weight={700}>
      Bumi
    </Txt>
    <Txt x={250} y={138} fill="#fca5a5" size={10} weight={700}>
      Bulan
    </Txt>
    <Txt x={160} y={24} fill={WHITE} size={10} weight={700}>
      gerhana Bulan: Matahari – Bumi – Bulan sejajar
    </Txt>
    <Pill x={100} y={152} w={120} label="umbra & penumbra" color={C1} h={20} size={8.5} />
  </Frame>
);

export const cometScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <defs>
      <linearGradient id={`${uid}-tail1`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor={CYAN} stopOpacity="0.65" />
        <stop offset="1" stopColor={CYAN} stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${uid}-tail2`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor={GOLD} stopOpacity="0.6" />
        <stop offset="1" stopColor={GOLD} stopOpacity="0" />
      </linearGradient>
    </defs>
    <Glow uid={uid} cx={30} cy={28} r={44} color={GOLD} opacity={0.42} />
    <circle cx="30" cy="28" r="13" fill={GOLD} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={30 + Math.cos(a) * 16}
          y1={28 + Math.sin(a) * 16}
          x2={30 + Math.cos(a) * 22}
          y2={28 + Math.sin(a) * 22}
          stroke={GOLD}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.8"
        />
      );
    })}
    <Txt x={38} y={62} fill={PALE} size={9} weight={700}>
      Matahari
    </Txt>
    <path
      d="M104 98 Q190 74 298 38 Q224 98 116 112 Z"
      fill={`url(#${uid}-tail1)`}
    />
    <path
      d="M104 102 Q186 114 298 128 Q200 128 108 112 Z"
      fill={`url(#${uid}-tail2)`}
    />
    <Glow uid={uid} cx={106} cy={103} r={36} color={CYAN} opacity={0.5} />
    <circle cx="106" cy="103" r="8" fill="#e0f2fe" />
    <circle cx="104" cy="101" r="3" fill="#ffffff" opacity="0.8" />
    <Txt x={96} y={148} fill={WHITE} size={11.5} weight={700}>
      Komet
    </Txt>
    <Txt x={96} y={162} fill={MUTE} size={8.5}>
      es, debu &amp; batuan
    </Txt>
    <Txt x={228} y={24} fill={WHITE} size={10} weight={700}>
      mendekati Matahari → es menyublim
    </Txt>
    <Pill x={182} y={148} w={122} label="ekor menjauhi Matahari" color={GOLD} h={20} size={8.2} />
  </Frame>
);

export const blackholeScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={92} color="#fb923c" opacity={0.24} />
    <g transform="rotate(-14 160 88)">
      <ellipse cx="160" cy="88" rx="90" ry="24" fill="none" stroke="#f97316" strokeWidth="10" opacity="0.35" />
      <ellipse cx="160" cy="88" rx="74" ry="19" fill="none" stroke={GOLD} strokeWidth="5" opacity="0.75" />
      <ellipse cx="160" cy="88" rx="52" ry="13" fill="none" stroke="#fef3c7" strokeWidth="2.4" opacity="0.8" />
      <ellipse cx="160" cy="88" rx="66" ry="16" fill="none" stroke={ROSE} strokeWidth="2" opacity="0.55" strokeDasharray="14 10" />
    </g>
    <circle cx="160" cy="88" r="40" fill={GOLD} opacity="0.22" />
    <circle cx="160" cy="88" r="33" fill="#02030a" />
    <circle cx="160" cy="88" r="36" fill="none" stroke={PALE} strokeWidth="2.2" opacity="0.85" />
    <path
      d="M 68 100 A 92 26 0 0 0 252 76"
      fill="none"
      stroke={GOLD}
      strokeWidth="4"
      opacity="0.8"
      transform="rotate(-14 160 88)"
      strokeLinecap="round"
    />
    <Txt x={160} y={24} fill={PALE} size={11.5} weight={700}>
      Lubang hitam
    </Txt>
    <Txt x={160} y={40} fill={MUTE} size={8.3}>
      gravitasi sangat kuat · cahaya pun tak dapat lepas
    </Txt>
    <Txt x={160} y={150} fill={WHITE} size={9} weight={700}>
      horizon peristiwa
    </Txt>
    <line x1="196" y1="146" x2="180" y2="112" stroke={C1} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
    <Pill x={92} y={154} w={136} label="Sagittarius A* · M87*" color={GOLD} h={18} size={8.5} />
  </Frame>
);

export const meteorScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <defs>
      <linearGradient id={`${uid}-streak`} x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={GOLD} stopOpacity="0" />
        <stop offset="0.7" stopColor={GOLD} stopOpacity="0.7" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0.95" />
      </linearGradient>
    </defs>
    <Glow uid={uid} cx={160} cy={270} r={190} color={CYAN} opacity={0.22} />
    <circle cx="160" cy="272" r="162" fill="none" stroke={CYAN} strokeWidth="10" opacity="0.16" />
    <circle cx="160" cy="272" r="158" fill="none" stroke={CYAN} strokeWidth="2" opacity="0.5" />
    <circle cx="160" cy="272" r="152" fill="#0c4a6e" />
    <path d="M72 150 q30 -24 62 -10 q16 12 -4 22 q-34 10 -58 -12 z" fill="#0e7490" opacity="0.55" />
    <path d="M190 140 q34 -8 52 12 q-16 14 -44 4 q-14 -6 -8 -16 z" fill="#0e7490" opacity="0.5" />
    <Sparkle x={34} y={42} r={4} color={PALE} opacity={0.85} />
    <Sparkle x={96} y={68} r={3} color={C1} opacity={0.8} />
    <Sparkle x={292} y={94} r={3.4} color={PALE} opacity={0.8} />
    <Sparkle x={58} y={92} r={2.6} color={C1} opacity={0.7} />
    <line x1="268" y1="26" x2="158" y2="102" stroke={`url(#${uid}-streak)`} strokeWidth="11" strokeLinecap="round" />
    <line x1="268" y1="26" x2="158" y2="102" stroke={`url(#${uid}-streak)`} strokeWidth="3.4" strokeLinecap="round" />
    <Glow uid={uid} cx={156} cy={104} r={22} color={PALE} opacity={0.65} />
    <circle cx="156" cy="104" r="4.5" fill="#ffffff" />
    <line x1="288" y1="54" x2="216" y2="90" stroke={C1} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
    <circle cx="216" cy="90" r="1.8" fill={WHITE} opacity="0.8" />
    <Txt x={24} y={30} fill={WHITE} size={10} weight={700} anchor="start">
      hujan meteor Perseid
    </Txt>
    <Txt x={24} y={44} fill={MUTE} size={8.5} anchor="start">
      sisa debu komet setiap tahun
    </Txt>
    <Txt x={232} y={132} fill={PALE} size={10.5} weight={700}>
      meteor
    </Txt>
    <Txt x={232} y={146} fill={MUTE} size={8}>
      meteoroid terbakar
    </Txt>
    <Txt x={232} y={158} fill={MUTE} size={8}>
      di atmosfer
    </Txt>
    <Txt x={70} y={156} fill={WHITE} size={9} anchor="start">
      jika sampai ke tanah
    </Txt>
    <Txt x={70} y={169} fill="#bae6fd" size={9} weight={700} anchor="start">
      disebut meteorit
    </Txt>
  </Frame>
);

export const nebulaScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={118} cy={82} r={74} color="#f472b6" opacity={0.42} />
    <Glow uid={uid} cx={200} cy={94} r={70} color="#22d3ee" opacity={0.32} />
    <Glow uid={uid} cx={160} cy={62} r={52} color="#a78bfa" opacity={0.42} />
    <Glow uid={uid} cx={90} cy={112} r={44} color="#c084fc" opacity={0.28} />
    <path
      d="M56 94 Q84 58 122 72 Q148 50 170 76 Q202 60 224 88 Q250 92 262 112 Q224 132 196 118 Q162 138 126 118 Q88 132 56 94 Z"
      fill="#f0abfc"
      opacity="0.18"
    />
    <path
      d="M76 86 Q100 68 128 82 Q150 66 170 86 Q188 80 202 98 Q170 112 146 100 Q112 114 76 86 Z"
      fill="#67e8f9"
      opacity="0.2"
    />
    <path
      d="M126 96 Q156 86 182 96 Q196 104 188 110 Q160 118 134 110 Q118 104 126 96 Z"
      fill="#0a0f2e"
      opacity="0.55"
    />
    <Sparkle x={92} y={62} r={6} color="#ffffff" />
    <Sparkle x={222} y={70} r={5} color="#bae6fd" />
    <Sparkle x={174} y={52} r={4} color={PALE} />
    <Sparkle x={70} y={118} r={4} color="#fbcfe8" />
    <Sparkle x={244} y={110} r={4.5} color="#a5f3fc" />
    <Sparkle x={136} y={120} r={3.5} color="#ffffff" />
    <circle cx="196" cy="62" r="2" fill="#ffffff" opacity="0.8" />
    <circle cx="60" cy="78" r="1.8" fill="#ffffff" opacity="0.7" />
    <Txt x={160} y={26} fill={WHITE} size={10.5} weight={700}>
      nebula = awan gas &amp; debu di ruang antarbintang
    </Txt>
    <Txt x={80} y={152} fill={PALE} size={10} weight={700}>
      nebula Orion
    </Txt>
    <Txt x={80} y={165} fill={MUTE} size={8}>
      terlihat berwarna-warni
    </Txt>
    <Pill x={172} y={148} w={128} label="tempat lahir bintang baru" color={C1} h={20} size={8} />
  </Frame>
);

export const orbitScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={92} color={C1} opacity={0.14} />
    <ellipse cx="160" cy="90" rx="116" ry="52" fill="none" stroke={C1} strokeWidth="1.8" strokeDasharray="6 6" opacity="0.6" />
    <Glow uid={uid} cx={146} cy={90} r={54} color={GOLD} opacity={0.44} />
    <circle cx="146" cy="90" r="21" fill={GOLD} />
    <circle cx="146" cy="90" r="21" fill="none" stroke="#fef3c7" strokeWidth="1.6" opacity="0.55" />
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={146 + Math.cos(a) * 24}
          y1={90 + Math.sin(a) * 24}
          x2={146 + Math.cos(a) * 30}
          y2={90 + Math.sin(a) * 30}
          stroke={GOLD}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.75"
        />
      );
    })}
    <Arrow x1={160} y1={38} x2={198} y2={40} color={GOLD} width={2.2} />
    <Txt x={206} y={34} fill={GOLD} size={8.5} anchor="start">
      arah revolusi
    </Txt>
    <circle cx="242" cy="68" r="10" fill="#2563eb" />
    <path d="M235 65 q5 -5 12 0 q4 5 -2 7 q-8 3 -10 -7 z" fill="#34d399" opacity="0.8" />
    <circle cx="242" cy="68" r="13" fill="none" stroke={CYAN} strokeWidth="1.2" opacity="0.5" />
    <Txt x={254} y={54} fill="#7dd3fc" size={9.5} weight={700} anchor="start">
      Bumi
    </Txt>
    <Txt x={146} y={134} fill={PALE} size={10} weight={700}>
      Matahari
    </Txt>
    <Txt x={160} y={24} fill={WHITE} size={10} weight={700}>
      orbit = jalur lengkung akibat gaya gravitasi
    </Txt>
    <Pill x={84} y={150} w={152} label="revolusi Bumi ± 365,25 hari" color={C1} h={20} size={8.5} />
  </Frame>
);

export const planetsScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={26} cy={90} r={62} color={GOLD} opacity={0.42} />
    <ellipse cx="26" cy="90" rx="104" ry="34" fill="none" stroke={C1} strokeWidth="1" strokeDasharray="3 6" opacity="0.3" />
    <ellipse cx="26" cy="90" rx="180" ry="58" fill="none" stroke={C1} strokeWidth="1" strokeDasharray="3 6" opacity="0.28" />
    <ellipse cx="26" cy="90" rx="252" ry="78" fill="none" stroke={C1} strokeWidth="1" strokeDasharray="3 6" opacity="0.25" />
    <circle cx="26" cy="90" r="24" fill={GOLD} />
    <circle cx="26" cy="90" r="24" fill="none" stroke="#fef3c7" strokeWidth="1.4" opacity="0.5" />
    <circle cx="70" cy="86" r="3.4" fill="#94a3b8" />
    <circle cx="92" cy="94" r="5.4" fill="#fcd34d" />
    <circle cx="114" cy="86" r="6.2" fill="#38bdf8" />
    <path d="M109 84 q4 -5 9 -1 q3 4 -2 6 q-6 2 -7 -5 z" fill="#34d399" opacity="0.8" />
    <circle cx="138" cy="96" r="4.6" fill="#fb923c" />
    <circle cx="172" cy="92" r="14" fill="#e2a56b" />
    <path d="M159 88 h26 M160 96 h24 M164 102 h18" stroke="#b97a52" strokeWidth="2.4" opacity="0.7" strokeLinecap="round" />
    <circle cx="216" cy="92" r="10.5" fill="#fcd34d" />
    <ellipse cx="216" cy="92" rx="19" ry="5.4" fill="none" stroke={PALE} strokeWidth="2.4" transform="rotate(-18 216 92)" />
    <ellipse cx="216" cy="92" rx="19" ry="5.4" fill="none" stroke={PALE} strokeWidth="2.4" transform="rotate(-18 216 92)" strokeDasharray="10 28" strokeDashoffset="21" />
    <circle cx="256" cy="86" r="7.4" fill="#7dd3fc" />
    <ellipse cx="256" cy="86" rx="11" ry="2.6" fill="none" stroke="#bae6fd" strokeWidth="1.2" transform="rotate(78 256 86)" opacity="0.7" />
    <circle cx="286" cy="94" r="7" fill="#3b82f6" />
    <Txt x={70} y={120} fill={MUTE} size={7.2}>
      Merkurius
    </Txt>
    <Txt x={92} y={136} fill={MUTE} size={7.2}>
      Venus
    </Txt>
    <Txt x={114} y={120} fill="#7dd3fc" size={7.2} weight={700}>
      Bumi
    </Txt>
    <Txt x={138} y={136} fill="#fdba74" size={7.2}>
      Mars
    </Txt>
    <Txt x={172} y={120} fill="#fde68a" size={7.2} weight={700}>
      Jupiter
    </Txt>
    <Txt x={216} y={136} fill="#fde68a" size={7.2}>
      Saturnus
    </Txt>
    <Txt x={256} y={120} fill="#bae6fd" size={7.2}>
      Uranus
    </Txt>
    <Txt x={286} y={136} fill="#93c5fd" size={7.2}>
      Neptunus
    </Txt>
    <Txt x={160} y={24} fill={WHITE} size={10} weight={700}>
      delapan planet mengelilingi Matahari
    </Txt>
    <Pill x={88} y={150} w={144} label="planet memantulkan cahaya" color={C1} h={20} size={8.2} />
  </Frame>
);

export const rocketScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={114} cy={144} r={60} color="#fb923c" opacity={0.34} />
    <Glow uid={uid} cx={150} cy={74} r={62} color={C1} opacity={0.16} />
    <Txt x={22} y={28} fill={WHITE} size={10.5} weight={700} anchor="start">
      roket = kendaraan reaksi
    </Txt>
    <Txt x={22} y={42} fill={MUTE} size={8.5} anchor="start">
      tidak memerlukan udara untuk mendorong
    </Txt>
    <g transform="rotate(24 150 84)">
      <path d="M140 122 Q150 154 150 168 Q150 154 160 122 Q150 130 140 122 Z" fill="#fb923c" />
      <path d="M145 122 Q150 142 150 154 Q150 142 155 122 Z" fill={PALE} />
      <polygon points="136,92 118,122 136,114" fill={ROSE} />
      <polygon points="164,92 182,122 164,114" fill={ROSE} />
      <rect x="142" y="114" width="16" height="9" rx="2" fill="#64748b" />
      <path d="M150 24 C166 46 168 82 164 114 H136 C132 82 134 46 150 24 Z" fill="#e2e8f0" />
      <path d="M150 24 C158 34 162 42 164 52 H136 C138 42 142 34 150 24 Z" fill={ROSE} />
      <rect x="136" y="98" width="28" height="6" fill={GOLD} />
      <circle cx="150" cy="66" r="8" fill={CYAN} stroke="#0e7490" strokeWidth="2" />
      <circle cx="147" cy="63" r="2.4" fill="#ffffff" opacity="0.8" />
    </g>
    <Arrow x1={108} y1={124} x2={70} y2={152} color={ROSE} width={2.4} />
    <Txt x={58} y={166} fill="#fda4af" size={8.5} weight={700}>
      aksi: gas ke belakang
    </Txt>
    <Arrow x1={206} y1={74} x2={244} y2={42} color={CYAN} width={2.4} />
    <Txt x={256} y={34} fill={CYAN} size={8.5} weight={700}>
      reaksi: roket melaju
    </Txt>
    <Pill x={84} y={154} w={152} label="roket air · peluncur satelit" color={GOLD} h={18} size={8.2} />
  </Frame>
);

export const satelliteScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={80} r={86} color={C1} opacity={0.18} />
    <Glow uid={uid} cx={160} cy={296} r={180} color={CYAN} opacity={0.2} />
    <path d="M30 122 Q160 -8 290 122" fill="none" stroke={C1} strokeWidth="1.6" strokeDasharray="5 6" opacity="0.55" />
    <circle cx="160" cy="300" r="166" fill="none" stroke={CYAN} strokeWidth="9" opacity="0.16" />
    <circle cx="160" cy="300" r="162" fill="none" stroke={CYAN} strokeWidth="2" opacity="0.5" />
    <circle cx="160" cy="300" r="156" fill="#0e7490" />
    <path d="M76 166 q26 -14 52 -2 q14 10 -4 18 q-30 8 -48 -16 z" fill="#34d399" opacity="0.75" />
    <path d="M178 160 q32 -8 50 8 q-12 14 -38 6 q-14 -6 -12 -14 z" fill="#34d399" opacity="0.65" />
    <rect x="58" y="64" width="66" height="34" rx="4" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="1.6" />
    <path d="M58 81 h66 M80 64 v34 M102 64 v34 M124 64 v34 M58 72 h66 M58 90 h66" stroke="#93c5fd" strokeWidth="1" opacity="0.55" />
    <rect x="196" y="64" width="66" height="34" rx="4" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="1.6" />
    <path d="M196 81 h66 M218 64 v34 M240 64 v34 M262 64 v34 M196 72 h66 M196 90 h66" stroke="#93c5fd" strokeWidth="1" opacity="0.55" />
    <line x1="124" y1="80" x2="136" y2="80" stroke="#cbd5e1" strokeWidth="2.4" />
    <line x1="184" y1="80" x2="196" y2="80" stroke="#cbd5e1" strokeWidth="2.4" />
    <rect x="136" y="64" width="48" height="38" rx="7" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.6" />
    <rect x="144" y="72" width="20" height="10" rx="2" fill="#0ea5e9" opacity="0.7" />
    <circle cx="172" cy="84" r="4" fill={GOLD} />
    <line x1="160" y1="102" x2="160" y2="116" stroke="#cbd5e1" strokeWidth="2" />
    <path d="M146 116 h28 q-2 12 -14 12 q-12 0 -14 -12 z" fill="#cbd5e1" />
    <line x1="160" y1="128" x2="160" y2="138" stroke="#cbd5e1" strokeWidth="1.6" />
    <circle cx="160" cy="140" r="3" fill={CYAN} />
    <Txt x={160} y={26} fill={WHITE} size={10.5} weight={700}>
      satelit buatan mengorbit Bumi
    </Txt>
    <Txt x={160} y={42} fill={MUTE} size={8.5}>
      ditempatkan pada orbit tertentu oleh roket
    </Txt>
    <Txt x={128} y={172} fill={WHITE} size={9} weight={700} anchor="start">
      sinyal dikirim ke Bumi
    </Txt>
    <Pill x={90} y={148} w={140} label="komunikasi · cuaca · GPS" color={C1} h={20} size={8.2} />
  </Frame>
);

export const supernovaScene: SceneFn = (uid) => {
  const spikes: Array<[number, number, number, string]> = [
    [0, 76, 8, GOLD],
    [45, 56, 6, CYAN],
    [90, 82, 8, PALE],
    [135, 54, 6, ROSE],
    [180, 72, 8, GOLD],
    [225, 52, 6, CYAN],
    [270, 78, 8, PALE],
    [315, 54, 6, ROSE],
  ];
  return (
    <Frame uid={uid}>
      <Glow uid={uid} cx={160} cy={88} r={92} color={GOLD} opacity={0.42} />
      <Glow uid={uid} cx={160} cy={88} r={48} color="#fff7ed" opacity={0.6} />
      {[52, 66].map((r, i) => (
        <circle
          key={r}
          cx="160"
          cy="88"
          r={r}
          fill="none"
          stroke={i === 0 ? CYAN : C1}
          strokeWidth="1.8"
          strokeDasharray="5 6"
          opacity={0.55 - i * 0.15}
        />
      ))}
      {spikes.map(([deg, len, width, color], i) => {
        const a = (deg * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={160 + Math.cos(a) * 22}
            y1={88 + Math.sin(a) * 22}
            x2={160 + Math.cos(a) * len}
            y2={88 + Math.sin(a) * len}
            stroke={color}
            strokeWidth={width}
            strokeLinecap="round"
            opacity="0.7"
          />
        );
      })}
      <polygon
        points={Array.from({ length: 16 })
          .map((_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const r = i % 2 === 0 ? 34 : 15;
            return `${(160 + Math.cos(a) * r).toFixed(1)},${(88 + Math.sin(a) * r).toFixed(1)}`;
          })
          .join(" ")}
        fill="#fff7ed"
      />
      <circle cx="160" cy="88" r="10" fill="#ffffff" />
      {[
        [74, 56],
        [252, 58],
        [70, 124],
        [258, 126],
        [112, 36],
        [214, 140],
        [286, 92],
        [42, 90],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 === 0 ? 2.6 : 1.8} fill={i % 3 === 0 ? CYAN : PALE} opacity="0.85" />
      ))}
      <Sparkle x={92} y={44} r={5} color={CYAN} opacity={0.85} />
      <Sparkle x={236} y={40} r={5} color={PALE} opacity={0.9} />
      <Sparkle x={284} y={118} r={4} color={ROSE} opacity={0.85} />
      <Txt x={160} y={24} fill={WHITE} size={10.5} weight={700}>
        ledakan akhir hidup bintang bermassa besar
      </Txt>
      <Pill x={90} y={150} w={140} label="menyebarkan unsur berat" color={GOLD} h={20} size={8.8} />
    </Frame>
  );
};

export const lightyearScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={48} cy={88} r={40} color={CYAN} opacity={0.28} />
    <Glow uid={uid} cx={270} cy={86} r={48} color={GOLD} opacity={0.42} />
    <Txt x={160} y={28} fill={PALE} size={12} weight={700}>
      tahun cahaya = satuan jarak
    </Txt>
    <Txt x={160} y={44} fill={ROSE} size={9} weight={700}>
      bukan satuan waktu!
    </Txt>
    <circle cx="48" cy="88" r="14" fill="#2563eb" />
    <path d="M38 84 q6 -6 14 -1 q5 6 -2 9 q-10 3 -12 -8 z" fill="#34d399" opacity="0.8" />
    <Txt x={48} y={118} fill="#7dd3fc" size={8.5} weight={700}>
      Bumi
    </Txt>
    <path d={wavePath(62, 256, 88, 6, 9)} fill="none" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
    <Arrow x1={238} y1={88} x2={258} y2={88} color={PALE} width={2} />
    <Sparkle x={270} y={86} r={13} color={PALE} />
    <circle cx="270" cy="86" r="4.5" fill="#fffbeb" />
    <Txt x={270} y={118} fill={PALE} size={8.5} weight={700}>
      bintang
    </Txt>
    <DoubleArrow x1={48} y1={132} x2={270} y2={132} color={C1} width={1.8} />
    <Txt x={160} y={148} fill={PALE} size={10} weight={700}>
      1 tahun cahaya ≈ 9,46 × 10¹² km
    </Txt>
    <Txt x={160} y={166} fill={MUTE} size={8.3}>
      Proxima Centauri berjarak sekitar 4,2 tahun cahaya dari Bumi
    </Txt>
  </Frame>
);

export const solarSystemScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={30} cy={90} r={72} color={GOLD} opacity={0.45} />
    <ellipse cx="30" cy="90" rx="62" ry="28" fill="none" stroke={C1} strokeWidth="1" opacity="0.32" />
    <ellipse cx="30" cy="90" rx="104" ry="46" fill="none" stroke={C1} strokeWidth="1" opacity="0.3" />
    <ellipse cx="30" cy="90" rx="148" ry="64" fill="none" stroke={C1} strokeWidth="1" opacity="0.28" />
    <ellipse cx="30" cy="90" rx="194" ry="82" fill="none" stroke={C1} strokeWidth="1" opacity="0.26" />
    <ellipse cx="30" cy="90" rx="242" ry="98" fill="none" stroke={C1} strokeWidth="1" opacity="0.22" />
    <circle cx="30" cy="90" r="26" fill={GOLD} />
    <circle cx="30" cy="90" r="26" fill="none" stroke="#fef3c7" strokeWidth="1.6" opacity="0.55" />
    <circle cx="82" cy="74" r="4" fill="#94a3b8" />
    <circle cx="116" cy="108" r="6" fill="#fcd34d" />
    <circle cx="146" cy="62" r="6.6" fill="#38bdf8" />
    <circle cx="155" cy="54" r="2.2" fill="#cbd5e1" />
    <circle cx="184" cy="118" r="5" fill="#fb923c" />
    <circle cx="222" cy="70" r="12" fill="#e2a56b" />
    <path d="M211 66 h22 M212 73 h20 M215 79 h14" stroke="#b97a52" strokeWidth="2.2" opacity="0.7" strokeLinecap="round" />
    <circle cx="256" cy="120" r="9" fill="#fcd34d" />
    <ellipse cx="256" cy="120" rx="17" ry="4.8" fill="none" stroke={PALE} strokeWidth="2.2" transform="rotate(-18 256 120)" />
    <ellipse cx="256" cy="120" rx="17" ry="4.8" fill="none" stroke={PALE} strokeWidth="2.2" transform="rotate(-18 256 120)" strokeDasharray="9 25" strokeDashoffset="18" />
    <circle cx="294" cy="76" r="6.4" fill="#7dd3fc" />
    <circle cx="284" cy="134" r="6" fill="#3b82f6" />
    <Txt x={36} y={136} fill={PALE} size={9} weight={700}>
      Matahari
    </Txt>
    <Txt x={160} y={24} fill={WHITE} size={10} weight={700}>
      tata surya: Matahari &amp; benda langit yang mengorbitnya
    </Txt>
    <Pill x={98} y={150} w={124} label="8 planet · 1 bintang" color={GOLD} h={20} size={9} />
  </Frame>
);

export const astronomiScenes: Record<string, SceneFn> = {
  asteroid: asteroidScene,
  atmosphere: atmosphereScene,
  star: starScene,
  moon: moonScene,
  "moon-phase": moonPhaseScene,
  galaxy: galaxyScene,
  eclipse: eclipseScene,
  comet: cometScene,
  blackhole: blackholeScene,
  meteor: meteorScene,
  nebula: nebulaScene,
  orbit: orbitScene,
  planets: planetsScene,
  rocket: rocketScene,
  satellite: satelliteScene,
  supernova: supernovaScene,
  lightyear: lightyearScene,
  "solar-system": solarSystemScene,
};
