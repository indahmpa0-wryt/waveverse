import type { ReactNode } from "react";
import {
  Arrow,
  Backdrop,
  DoubleArrow,
  Glow,
  PALETTES,
  Pill,
  Txt,
  type SceneFn,
} from "./kit";

const P = PALETTES.gelombang;
const C1 = "#67e8f9";
const C2 = "#a78bfa";
const WARM = "#fbbf24";

function Frame({ uid, children }: { uid: string; children: ReactNode }) {
  return (
    <>
      <Backdrop uid={uid} {...P} />
      {children}
    </>
  );
}

/** Gelombang sinus di sepanjang x. */
function wavePath(
  x0: number,
  x1: number,
  y: number,
  amp: number,
  cycles: number,
  steps = 80,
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

export const pendulumScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={120} r={78} color={C1} opacity={0.22} />
    <rect x="104" y="30" width="112" height="7" rx="3.5" fill="#1e3a52" />
    <line x1="160" y1="37" x2="160" y2="128" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 5" opacity="0.6" />
    <line x1="160" y1="37" x2="204" y2="112" stroke={C2} strokeWidth="1.5" opacity="0.4" />
    <circle cx="204" cy="112" r="12" fill={C2} opacity="0.28" />
    <line x1="160" y1="37" x2="116" y2="112" stroke={C1} strokeWidth="2.5" />
    <circle cx="116" cy="112" r="13" fill={C1} />
    <circle cx="112" cy="108" r="4" fill="#ffffff" opacity="0.4" />
    <path d="M116 112 A 52 52 0 0 0 204 112" fill="none" stroke={WARM} strokeWidth="1.6" strokeDasharray="3 4" opacity="0.8" />
    <circle cx="160" cy="37" r="5" fill="#e2e8f0" />
    <DoubleArrow x1={116} y1={140} x2={160} y2={140} color={WARM} />
    <Txt x={138} y={158} fill={WARM} size={10}>
      amplitudo
    </Txt>
    <Txt x={248} y={100} fill={C1} size={11} weight={700}>
      ayunan
    </Txt>
    <Txt x={248} y={114} fill="#94a3b8" size={9}>
      titik seimbang
    </Txt>
  </Frame>
);

export const waveSpeedScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={92} r={92} color={C1} opacity={0.2} />
    <line x1="26" y1="96" x2="294" y2="96" stroke="#94a3b8" strokeWidth="1" opacity="0.3" />
    <path d={wavePath(30, 290, 96, 34, 2.4)} fill="none" stroke={C1} strokeWidth="3" strokeLinecap="round" />
    <path d={wavePath(30, 290, 96, 34, 2.4)} fill="none" stroke={WARM} strokeWidth="6" strokeLinecap="round" strokeDasharray="2 160" />
    <Arrow x1={190} y1={50} x2={264} y2={50} color={WARM} width={2.5} />
    <Txt x={226} y={42} fill={WARM} size={12} weight={700}>
      v
    </Txt>
    <DoubleArrow x1={98} y1={160} x2={180} y2={160} color={C2} />
    <Txt x={139} y={152} fill={C2} size={10}>
      λ
    </Txt>
    <Pill x={94} y={136} w={132} label="v = λ × f" color={WARM} />
    <Txt x={44} y={48} fill="#94a3b8" size={9} anchor="start">
      arah rambat →
    </Txt>
  </Frame>
);

export const diffractionScene: SceneFn = (uid) => {
  const incoming = [46, 68, 90, 112, 134];
  return (
    <Frame uid={uid}>
      <Glow uid={uid} cx={210} cy={90} r={78} color={C1} opacity={0.24} />
      <rect x="88" y="32" width="12" height="44" rx="3" fill="#1e3a52" stroke="#38bdf8" strokeOpacity="0.35" />
      <rect x="88" y="104" width="12" height="44" rx="3" fill="#1e3a52" stroke="#38bdf8" strokeOpacity="0.35" />
      {incoming.map((y) => (
        <line key={y} x1="28" y1={y} x2="76" y2={y} stroke={C1} strokeWidth="2" opacity="0.55" />
      ))}
      <line x1="28" y1="30" x2="28" y2="150" stroke={C1} strokeWidth="1.5" opacity="0.3" strokeDasharray="3 4" />
      {[22, 36, 50, 64, 78].map((r) => (
        <path
          key={r}
          d={`M ${118 + r * 0.25} ${90 - r} A ${r} ${r} 0 0 1 ${118 + r * 0.25} ${90 + r}`}
          fill="none"
          stroke={WARM}
          strokeWidth="2.2"
          opacity={0.95 - r * 0.008}
          strokeLinecap="round"
        />
      ))}
      <Txt x={50} y={160} fill="#94a3b8" size={9.5}>
        gelombang datang
      </Txt>
      <Txt x={232} y={160} fill={WARM} size={9.5}>
        celah sempit
      </Txt>
      <line x1="94" y1="102" x2="94" y2="146" stroke={WARM} strokeWidth="1" strokeDasharray="2 3" opacity="0.7" />
    </Frame>
  );
};

export const oscillationGraphScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={92} r={86} color={C1} opacity={0.18} />
    <Arrow x1={46} y1={142} x2={282} y2={142} color="#94a3b8" width={1.5} />
    <Arrow x1={46} y1={142} x2={46} y2={36} color="#94a3b8" width={1.5} />
    <Txt x={34} y={42} fill="#cbd5e1" size={10}>
      x
    </Txt>
    <Txt x={288} y={154} fill="#cbd5e1" size={10}>
      t
    </Txt>
    <path d={wavePath(46, 274, 92, 38, 3)} fill="none" stroke={C1} strokeWidth="2.8" strokeLinecap="round" />
    {[1, 2, 3].map((n) => (
      <circle key={n} cx={46 + (228 / 3) * n} cy={92} r="3.5" fill={WARM} />
    ))}
    <DoubleArrow x1={46} y1={160} x2={122} y2={160} color={WARM} />
    <Txt x={84} y={173} fill={WARM} size={9.5}>
      1 getaran
    </Txt>
    <line x1={122} y1={92} x2={122} y2={150} stroke={C2} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
    <Pill x={196} y={34} w={86} label="f = n / t" color={C2} />
  </Frame>
);

export const waveProfileScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={100} r={92} color={C1} opacity={0.2} />
    <line x1="24" y1="100" x2="296" y2="100" stroke="#94a3b8" strokeWidth="1" opacity="0.3" />
    <path d={wavePath(28, 292, 100, 36, 2.5)} fill="none" stroke={C1} strokeWidth="3.2" strokeLinecap="round" />
    <circle cx="81" cy="64" r="4.5" fill={WARM} />
    <circle cx="133" cy="136" r="4.5" fill={C2} />
    <line x1="81" y1="64" x2="81" y2="46" stroke={WARM} strokeWidth="1" strokeDasharray="2 3" />
    <Txt x={81} y={41} fill={WARM} size={10}>
      puncak
    </Txt>
    <line x1="133" y1="136" x2="133" y2="152" stroke={C2} strokeWidth="1" strokeDasharray="2 3" />
    <Txt x={133} y={164} fill={C2} size={10}>
      lembah
    </Txt>
    <Arrow x1={196} y1={38} x2={252} y2={38} color={C1} width={2} />
    <Txt x={224} y={56} fill="#a5f3fc" size={9.5}>
      energi merambat
    </Txt>
    <Pill x={206} y={126} w={88} label="gelombang" color={C1} />
  </Frame>
);

export const longitudinalWaveScene: SceneFn = (uid) => {
  const bars: Array<{ x: number; o: number }> = [];
  for (let i = 0; i < 34; i++) {
    const phase = (i / 34) * Math.PI * 4;
    const cum = 32 + i * 7.6 - Math.sin(phase) * 2.8;
    bars.push({ x: cum, o: 0.55 + Math.abs(Math.cos(phase)) * 0.45 });
  }
  return (
    <Frame uid={uid}>
      <rect x="26" y="54" width="268" height="72" rx="16" fill="#0b2a3f" opacity="0.7" stroke="#38bdf8" strokeOpacity="0.2" />
      {bars.map((bar, i) => (
        <line
          key={i}
          x1={bar.x}
          y1={66}
          x2={bar.x}
          y2={114}
          stroke={i % 2 ? C1 : C2}
          strokeWidth="3.4"
          strokeLinecap="round"
          opacity={bar.o}
        />
      ))}
      <Txt x={100} y={148} fill={WARM} size={10}>
        rapatan
      </Txt>
      <Txt x={222} y={148} fill={C1} size={10}>
        renggangan
      </Txt>
      <Arrow x1={128} y1={42} x2={196} y2={42} color={WARM} width={2} />
      <Txt x={162} y={34} fill={WARM} size={10}>
        arah rambat
      </Txt>
    </Frame>
  );
};

export const transverseWaveScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={140} cy={92} r={84} color={C1} opacity={0.2} />
    <rect x="22" y="36" width="20" height="96" rx="10" fill="#f59e0b" opacity="0.85" />
    <circle cx="32" cy="84" r="10" fill="#fde68a" />
    <path d={wavePath(44, 292, 92, 34, 2.2)} fill="none" stroke={C1} strokeWidth="3.2" strokeLinecap="round" />
    <line x1="198" y1="46" x2="198" y2="138" stroke={WARM} strokeWidth="1.5" strokeDasharray="3 4" opacity="0.7" />
    <DoubleArrow x1={212} y1={58} x2={212} y2={126} color={WARM} />
    <Txt x={226} y={96} fill={WARM} size={9.5} anchor="start">
      arah getar
    </Txt>
    <Arrow x1={60} y1={154} x2={258} y2={154} color={C1} width={2} />
    <Txt x={160} y={171} fill="#a5f3fc" size={9.5}>
      arah rambat
    </Txt>
  </Frame>
);

export const wavelengthScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={84} r={92} color={C1} opacity={0.18} />
    <path d={wavePath(24, 296, 86, 34, 2.25)} fill="none" stroke={C1} strokeWidth="3" strokeLinecap="round" />
    <circle cx="58" cy="52" r="5" fill={WARM} />
    <circle cx="184" cy="52" r="5" fill={WARM} />
    <line x1="58" y1="52" x2="58" y2="134" stroke={WARM} strokeWidth="1" strokeDasharray="3 4" opacity="0.7" />
    <line x1="184" y1="52" x2="184" y2="134" stroke={WARM} strokeWidth="1" strokeDasharray="3 4" opacity="0.7" />
    <DoubleArrow x1={58} y1={134} x2={184} y2={134} color={WARM} />
    <rect x="102" y="128" width="38" height="20" rx="10" fill="#2a1f08" stroke={WARM} strokeOpacity="0.5" />
    <Txt x={121} y={142} fill={WARM} size={12} weight={700}>
      λ
    </Txt>
    <Pill x={112} y={156} w={96} label="satu gelombang" color={C2} h={18} size={9} />
  </Frame>
);

export const clockPendulumScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={86} color={C1} opacity={0.22} />
    <rect x="92" y="24" width="136" height="104" rx="18" fill="#0c2438" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="1.5" />
    <circle cx="160" cy="76" r="38" fill="#0a1a2c" stroke={C1} strokeWidth="2.5" />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={160 + Math.cos(a) * 31}
          y1={76 + Math.sin(a) * 31}
          x2={160 + Math.cos(a) * 35}
          y2={76 + Math.sin(a) * 35}
          stroke="#94a3b8"
          strokeWidth="1.6"
          opacity="0.7"
        />
      );
    })}
    <line x1="160" y1="76" x2="160" y2="50" stroke="#f8fafc" strokeWidth="2.6" strokeLinecap="round" />
    <line x1="160" y1="76" x2="182" y2="84" stroke={WARM} strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="160" cy="76" r="3.5" fill={WARM} />
    <line x1="160" y1="128" x2="198" y2="150" stroke={C2} strokeWidth="2" />
    <circle cx="200" cy="151" r="9" fill={WARM} />
    <Txt x={48} y={150} fill="#94a3b8" size={9} anchor="start">
      satu ayunan
    </Txt>
    <Txt x={48} y={163} fill={C1} size={9.5} anchor="start">
      = 1 periode T
    </Txt>
  </Frame>
);

export const dampingScene: SceneFn = (uid) => {
  const n = 120;
  const pts: string[] = [];
  const env: string[] = [];
  const envB: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = 24 + t * 272;
    const amp = 42 * Math.exp(-t * 3.1);
    const y = 90 - Math.sin(t * Math.PI * 2 * 5.5) * amp;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
    env.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${(90 - amp).toFixed(1)}`);
    envB.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${(90 + amp).toFixed(1)}`);
  }
  return (
    <Frame uid={uid}>
      <line x1="24" y1="90" x2="296" y2="90" stroke="#94a3b8" strokeWidth="1" opacity="0.3" />
      <path d={env.join(" ")} fill="none" stroke={C2} strokeWidth="1.3" strokeDasharray="4 4" opacity="0.7" />
      <path d={envB.join(" ")} fill="none" stroke={C2} strokeWidth="1.3" strokeDasharray="4 4" opacity="0.7" />
      <path d={pts.join(" ")} fill="none" stroke={C1} strokeWidth="3" strokeLinecap="round" />
      <Arrow x1={210} y1={148} x2={280} y2={148} color={WARM} width={2} />
      <Txt x={245} y={164} fill={WARM} size={9.5}>
        waktu
      </Txt>
      <Txt x={56} y={42} fill="#a5f3fc" size={10} anchor="start">
        amplitudo mengecil
      </Txt>
      <Pill x={112} y={148} w={86} label="teredam" color={C2} h={20} />
    </Frame>
  );
};

export const resonanceScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={228} cy={84} r={64} color={WARM} opacity={0.3} />
    <line x1="42" y1="140" x2="42" y2="112" stroke={C1} strokeWidth="5" strokeLinecap="round" />
    <line x1="42" y1="140" x2="42" y2="44" stroke={C1} strokeWidth="5" strokeLinecap="round" />
    <circle cx="42" cy="112" r="9" fill={C1} />
    <line x1="216" y1="140" x2="216" y2="112" stroke={WARM} strokeWidth="5" strokeLinecap="round" />
    <line x1="216" y1="140" x2="216" y2="44" stroke={WARM} strokeWidth="5" strokeLinecap="round" />
    <circle cx="216" cy="112" r="9" fill={WARM} />
    {[24, 38, 52].map((r, i) => (
      <path
        key={r}
        d={`M ${50 + r} ${76 - r * 0.55} Q ${58 + r} ${82} ${50 + r} ${88 + r * 0.55}`}
        fill="none"
        stroke={C1}
        strokeWidth="1.8"
        opacity={0.7 - i * 0.15}
      />
    ))}
    {[24, 38, 52].map((r, i) => (
      <path
        key={`w${r}`}
        d={`M ${208 - r} ${74 - r * 0.6} Q ${200 - r} ${82} ${208 - r} ${90 + r * 0.6}`}
        fill="none"
        stroke={WARM}
        strokeWidth="1.8"
        opacity={0.8 - i * 0.15}
      />
    ))}
    <DoubleArrow x1={96} y1={60} x2={164} y2={60} color={WARM} />
    <Txt x={130} y={50} fill={WARM} size={9.5}>
      f sama
    </Txt>
    <Pill x={82} y={146} w={98} label="resonansi" color={C1} />
    <Txt x={130} y={129} fill="#94a3b8" size={9}>
      ikut bergetar
    </Txt>
  </Frame>
);

export const pendulumOffsetScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={112} r={78} color={C1} opacity={0.2} />
    <rect x="104" y="30" width="112" height="7" rx="3.5" fill="#1e3a52" />
    <line x1="160" y1="37" x2="160" y2="136" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 5" opacity="0.65" />
    <line x1="160" y1="37" x2="198" y2="110" stroke={C1} strokeWidth="2.5" />
    <circle cx="198" cy="110" r="13" fill={C1} />
    <circle cx="194" cy="106" r="4" fill="#ffffff" opacity="0.4" />
    <path d="M198 110 A 52 52 0 0 0 160 136" fill="none" stroke={C2} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
    <line x1="160" y1="136" x2="198" y2="136" stroke={WARM} strokeWidth="2" strokeDasharray="4 3" />
    <DoubleArrow x1={160} y1={152} x2={198} y2={152} color={WARM} />
    <Txt x={179} y={170} fill={WARM} size={10}>
      simpangan x
    </Txt>
    <Txt x={160} y={28} fill="#94a3b8" size={9}>
      titik seimbang
    </Txt>
    <circle cx="160" cy="37" r="5" fill="#e2e8f0" />
  </Frame>
);

export const getaranScenes: Record<string, SceneFn> = {
  pendulum: pendulumScene,
  "wave-speed": waveSpeedScene,
  diffraction: diffractionScene,
  "oscillation-graph": oscillationGraphScene,
  "wave-profile": waveProfileScene,
  "longitudinal-wave": longitudinalWaveScene,
  "transverse-wave": transverseWaveScene,
  wavelength: wavelengthScene,
  "clock-pendulum": clockPendulumScene,
  damping: dampingScene,
  resonance: resonanceScene,
  "pendulum-offset": pendulumOffsetScene,
};
