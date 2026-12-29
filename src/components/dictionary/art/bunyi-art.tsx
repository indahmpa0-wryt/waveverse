import type { ReactNode } from "react";
import {
  Arrow,
  Backdrop,
  Glow,
  PALETTES,
  Pill,
  Txt,
  type SceneFn,
} from "./kit";

const P = PALETTES.bunyi;
const C1 = "#f0abfc";
const C2 = "#c4b5fd";
const WARM = "#fbbf24";
const MUTE = "#94a3b8";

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

export const frequencyScaleScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={86} r={92} color={C1} opacity={0.16} />
    <Txt x={54} y={48} fill={MUTE} size={9}>
      Infrasonik
    </Txt>
    <Txt x={160} y={48} fill={C1} size={10} weight={700}>
      Audiosonik
    </Txt>
    <Txt x={266} y={48} fill={WARM} size={9}>
      Ultrasonik
    </Txt>
    <rect x="28" y="62" width="72" height="52" rx="12" fill="#3b1d63" stroke={C2} strokeOpacity="0.35" />
    <rect x="104" y="62" width="112" height="52" rx="12" fill={C1} fillOpacity="0.2" stroke={C1} strokeOpacity="0.7" strokeWidth="1.5" />
    <rect x="220" y="62" width="72" height="52" rx="12" fill="#4a2a10" stroke={WARM} strokeOpacity="0.4" />
    <path d="M38 92 q6 -14 12 0 t12 0 t12 0" fill="none" stroke={C2} strokeWidth="1.8" opacity="0.7" />
    <path d="M118 88 q5 -12 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" fill="none" stroke={C1} strokeWidth="2.4" />
    <path d="M230 88 q1.5 -10 3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0" fill="none" stroke={WARM} strokeWidth="2" />
    <Txt x={64} y={132} fill={C2} size={10} weight={700}>
      &lt; 20 Hz
    </Txt>
    <Txt x={160} y={132} fill={C1} size={11} weight={700}>
      20 – 20.000 Hz
    </Txt>
    <Txt x={256} y={132} fill={WARM} size={10} weight={700}>
      &gt; 20 kHz
    </Txt>
    <Txt x={160} y={158} fill="#e9d5ff" size={9.5}>
      rentang pendengaran manusia
    </Txt>
    <line x1="104" y1="122" x2="104" y2="58" stroke={C1} strokeWidth="1" strokeDasharray="2 3" opacity="0.7" />
    <line x1="216" y1="122" x2="216" y2="58" stroke={C1} strokeWidth="1" strokeDasharray="2 3" opacity="0.7" />
  </Frame>
);

export const speakerWaveScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={140} cy={90} r={84} color={C1} opacity={0.22} />
    <rect x="28" y="54" width="58" height="72" rx="10" fill="#241242" stroke={C2} strokeOpacity="0.5" />
    <rect x="36" y="64" width="30" height="52" rx="6" fill="#3b1d63" />
    <circle cx="51" cy="78" r="10" fill="#1a0b33" stroke={C2} strokeOpacity="0.6" />
    <circle cx="51" cy="104" r="15" fill="#1a0b33" stroke={C1} strokeOpacity="0.7" strokeWidth="1.6" />
    {[22, 40, 58, 76].map((r, i) => (
      <path
        key={r}
        d={`M ${104 + r * 0.5} ${90 - r} A ${r} ${r} 0 0 1 ${104 + r * 0.5} ${90 + r}`}
        fill="none"
        stroke={i % 2 ? C1 : C2}
        strokeWidth="2.4"
        opacity={0.95 - i * 0.17}
        strokeLinecap="round"
      />
    ))}
    <g fill={C1}>
      <circle cx="168" cy="56" r="3" />
      <circle cx="190" cy="64" r="3" />
      <circle cx="210" cy="56" r="3" />
      <circle cx="232" cy="64" r="3" />
    </g>
    <g fill={WARM}>
      <circle cx="252" cy="56" r="3" />
      <circle cx="270" cy="64" r="3" />
    </g>
    <Txt x={214} y={98} fill={C1} size={10}>
      gelombang bunyi
    </Txt>
    <Txt x={214} y={114} fill={MUTE} size={9}>
      merambat di udara
    </Txt>
    <Pill x={150} y={140} w={116} label="longitudinal" color={C2} />
  </Frame>
);

export const thunderDistanceScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={70} cy={60} r={66} color={WARM} opacity={0.22} />
    <path
      d="M42 74 a18 18 0 0 1 10 -34 a24 24 0 0 1 44 4 a16 16 0 0 1 8 30 z"
      fill="#3b2a5e"
      stroke={C2}
      strokeOpacity="0.5"
    />
    <polyline points="76,72 64,96 80,96 66,122" fill="none" stroke={WARM} strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
    <rect x="190" y="108" width="52" height="40" rx="10" fill="#2a1450" stroke={C2} strokeOpacity="0.5" />
    <circle cx="250" cy="104" r="13" fill={C1} opacity="0.85" />
    <path d="M250 104 v-14 M250 104 l9 6" stroke="#2a1450" strokeWidth="2.4" strokeLinecap="round" />
    <line x1="224" y1="122" x2="244" y2="118" stroke={C2} strokeWidth="2.4" strokeLinecap="round" />
    <line x1="80" y1="118" x2="252" y2="118" stroke={MUTE} strokeWidth="1.2" strokeDasharray="4 5" opacity="0.6" />
    <Arrow x1={92} y1={134} x2={250} y2={134} color={C1} width={2} dash="6 5" />
    <Txt x={168} y={154} fill={C1} size={10}>
      bunyi butuh waktu t
    </Txt>
    <Pill x={196} y={32} w={98} label="s = 340 × t" color={WARM} />
    <Txt x={30} y={150} fill={MUTE} size={9} anchor="start">
      kilat terlihat dulu
    </Txt>
  </Frame>
);

export const dbMeterScene: SceneFn = (uid) => {
  const ticks = [30, 60, 90, 120];
  return (
    <Frame uid={uid}>
      <Glow uid={uid} cx={160} cy={88} r={84} color={C1} opacity={0.2} />
      <rect x="104" y="30" width="112" height="122" rx="16" fill="#241242" stroke={C1} strokeOpacity="0.5" strokeWidth="1.6" />
      <rect x="118" y="46" width="84" height="42" rx="8" fill="#12082a" stroke={C2} strokeOpacity="0.4" />
      <Txt x={160} y={74} fill={C1} size={22} weight={700}>
        60
      </Txt>
      <Txt x={190} y={72} fill={C2} size={10}>
        dB
      </Txt>
      {ticks.map((t, i) => (
        <g key={t}>
          <circle cx="124" cy={104 + i * 10} r={3} fill={i === 1 ? WARM : "#4c2a78"} />
          <rect x="136" y={101 + i * 10} width={i === 1 ? 54 : 24 + i * 10} height="6" rx="3" fill={i === 1 ? WARM : C2} opacity={i === 1 ? 0.95 : 0.35} />
          <Txt x={202} y={108 + i * 10} fill={MUTE} size={8} anchor="end">
            {t}
          </Txt>
        </g>
      ))}
      <Pill x={22} y={44} w={66} label="bisik 30" color={MUTE} h={20} size={9} />
      <Pill x={22} y={78} w={66} label="jalan 85" color={C2} h={20} size={9} />
      <Pill x={232} y={44} w={72} label="konser 120" color={C1} h={20} size={9} />
      <Pill x={232} y={78} w={72} label="desibel" color={WARM} h={20} size={9} />
      <Txt x={160} y={170} fill="#c4b5fd" size={9}>
        skala logaritmik
      </Txt>
    </Frame>
  );
};

export const dopplerScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={196} cy={84} r={84} color={WARM} opacity={0.22} />
    {[-58, -42, -26, 22, 38, 56].map((r, i) => (
      <circle key={r} cx={186} cy="84" r={Math.abs(r)} fill="none" stroke={r > 0 ? C1 : C2} strokeWidth="2" opacity={0.6 - i * 0.04} />
    ))}
    <rect x="166" y="72" width="40" height="24" rx="7" fill="#f5f3ff" />
    <rect x="188" y="64" width="10" height="12" rx="3" fill={WARM} />
    <circle cx="176" cy="98" r="5" fill="#1e1b4b" />
    <circle cx="196" cy="98" r="5" fill="#1e1b4b" />
    <rect x="180" y="78" width="12" height="7" rx="2" fill={C1} />
    <Arrow x1={150} y1={122} x2={230} y2={122} color={WARM} width={2.4} />
    <Txt x={190} y={140} fill={WARM} size={9.5}>
      sumber mendekat
    </Txt>
    <Txt x={68} y={52} fill={C2} size={11} weight={700}>
      rendah
    </Txt>
    <Txt x={254} y={52} fill={C1} size={11} weight={700}>
      tinggi
    </Txt>
    <Txt x={68} y={66} fill={MUTE} size={8.5}>
      renggang
    </Txt>
    <Txt x={254} y={66} fill={MUTE} size={8.5}>
      rapat
    </Txt>
    <Pill x={98} y={150} w={124} label="efek Doppler" color={C1} />
  </Frame>
);

export const reverbRoomScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <rect x="34" y="30" width="252" height="120" rx="14" fill="#1c0e36" stroke={C2} strokeOpacity="0.45" strokeWidth="1.6" />
    <rect x="34" y="132" width="252" height="18" rx="9" fill="#3b1d63" opacity="0.8" />
    <rect x="48" y="48" width="38" height="50" rx="7" fill="#2a1450" stroke={C1} strokeOpacity="0.5" />
    <circle cx="67" cy="64" r="8" fill="#12082a" stroke={C2} strokeOpacity="0.6" />
    <circle cx="67" cy="84" r="11" fill="#12082a" stroke={C1} strokeOpacity="0.6" />
    <polyline points="94,70 142,44 180,84 232,48 206,98 250,84" fill="none" stroke={C1} strokeWidth="2" opacity="0.9" strokeLinejoin="round" />
    <polyline points="100,88 150,64 190,102 238,72" fill="none" stroke={C2} strokeWidth="1.6" opacity="0.6" strokeDasharray="4 4" />
    <path d="M76 44 q14 -8 28 0" fill="none" stroke={WARM} strokeWidth="2" />
    <rect x="160" y="118" width="52" height="12" rx="4" fill={WARM} opacity="0.55" />
    <Txt x={186} y={127} fill="#2a1450" size={8} weight={700}>
      karpet
    </Txt>
    <Txt x={236} y={44} fill={C1} size={9.5}>
      pantulan berulang
    </Txt>
    <Txt x={160} y={166} fill="#e9d5ff" size={9.5}>
      gaung: bunyi pantul datang bersamaan
    </Txt>
  </Frame>
);

export const echoCliffScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={250} cy={90} r={62} color={C1} opacity={0.2} />
    <path d="M262 32 L298 32 L298 156 L268 156 L254 120 L268 86 L256 58 Z" fill="#3b2a5e" stroke={C2} strokeOpacity="0.45" />
    <path d="M270 44 L284 56 M276 96 L288 108 M272 130 L286 142" stroke={C2} strokeWidth="1.4" opacity="0.4" />
    <polygon points="28,150 42,112 54,126 66,96 82,120 92,104 112,150" fill="#2a1450" stroke={C1} strokeOpacity="0.35" />
    <circle cx="132" cy="92" r="11" fill="#fde68a" />
    <path d="M118 122 Q132 102 146 122 L148 148 L116 148 Z" fill="#7c3aed" />
    {[18, 32, 46].map((r, i) => (
      <path key={r} d={`M ${152 + r * 0.6} ${86 - r} A ${r} ${r} 0 0 1 ${152 + r * 0.6} ${86 + r}`} fill="none" stroke={WARM} strokeWidth="2.2" opacity={0.9 - i * 0.2} strokeLinecap="round" />
    ))}
    {[18, 32, 46].map((r, i) => (
      <path key={`b${r}`} d={`M ${254 - r * 0.6} ${84 - r} A ${r} ${r} 0 0 0 ${254 - r * 0.6} ${84 + r}`} fill="none" stroke={C1} strokeWidth="2.2" opacity={0.9 - i * 0.2} strokeLinecap="round" strokeDasharray="5 4" />
    ))}
    <Pill x={126} y={34} w={64} label="gema" color={C1} />
    <Pill x={88} y={156} w={144} label="s = v × t / 2" color={WARM} />
  </Frame>
);

export const intensitySphereScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={132} cy={88} r={40} color={WARM} opacity={0.5} />
    <circle cx="132" cy="88" r="11" fill={WARM} />
    {[34, 60, 86].map((r, i) => (
      <circle key={r} cx="132" cy="88" r={r} fill="none" stroke={i === 1 ? C1 : C2} strokeWidth={i === 1 ? 2.2 : 1.5} opacity={0.75 - i * 0.15} />
    ))}
    <path d="M132 56 A32 32 0 0 1 156 69 L132 88 Z" fill={C1} fillOpacity="0.28" stroke={C1} strokeOpacity="0.6" />
    <Arrow x1={140} y1={78} x2={236} y2={64} color={WARM} width={2} />
    <Txt x={262} y={40} fill={WARM} size={10}>
      jarak makin jauh
    </Txt>
    <Txt x={262} y={54} fill={MUTE} size={8.5}>
      intensitas makin kecil
    </Txt>
    <Pill x={196} y={132} w={104} label="I = P / A" color={C1} />
    <Txt x={110} y={160} fill={C2} size={9.5}>
      daya P menyebar ke luas A
    </Txt>
  </Frame>
);

export const pitchCompareScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={88} color={C1} opacity={0.14} />
    <rect x="24" y="38" width="272" height="48" rx="12" fill="#241242" stroke={C1} strokeOpacity="0.35" />
    <path d={wavePath(36, 284, 62, 12, 9)} fill="none" stroke={C1} strokeWidth="2.4" />
    <Txt x={290} y={83} fill={C1} size={8.5} anchor="end">
      nada tinggi · frekuensi besar
    </Txt>
    <rect x="24" y="98" width="272" height="48" rx="12" fill="#241242" stroke={C2} strokeOpacity="0.35" />
    <path d={wavePath(36, 284, 120, 12, 3)} fill="none" stroke={C2} strokeWidth="2.4" />
    <Txt x={290} y={143} fill={C2} size={8.5} anchor="end">
      nada rendah · frekuensi kecil
    </Txt>
    <line x1="36" y1="30" x2="36" y2="38" stroke={MUTE} strokeWidth="1" />
    <line x1="284" y1="30" x2="284" y2="38" stroke={MUTE} strokeWidth="1" />
    <Txt x={160} y={176} fill="#e9d5ff" size={9.5}>
      makin rapat gelombang, makin tinggi nada
    </Txt>
  </Frame>
);

export const soundReflectionScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={230} cy={90} r={74} color={C1} opacity={0.2} />
    <rect x="228" y="32" width="12" height="116" rx="4" fill="#3b2a5e" stroke={C1} strokeOpacity="0.5" strokeWidth="1.5" />
    {[44, 64, 84, 104, 124].map((y) => (
      <line key={y} x1="240" y1={y} x2="252" y2={y - 10} stroke={C2} strokeWidth="1.2" opacity="0.45" />
    ))}
    <line x1="52" y1="92" x2="228" y2="92" stroke={MUTE} strokeWidth="1.2" strokeDasharray="5 5" opacity="0.7" />
    <Arrow x1={56} y1={136} x2={222} y2={94} color={WARM} width={2.4} />
    <Arrow x1={222} y1={94} x2={52} y2={48} color={C1} width={2.4} />
    <path d="M176 92 A 34 34 0 0 0 172 108" fill="none" stroke={WARM} strokeWidth="1.6" />
    <path d="M186 92 A 34 34 0 0 1 190 78" fill="none" stroke={C1} strokeWidth="1.6" />
    <Txt x={192} y={118} fill={WARM} size={10}>
      θ datang
    </Txt>
    <Txt x={196} y={62} fill={C1} size={10}>
      θ pantul
    </Txt>
    <Txt x={58} y={156} fill={WARM} size={9.5} anchor="start">
      bunyi datang
    </Txt>
    <Txt x={58} y={42} fill={C1} size={9.5} anchor="start">
      bunyi pantul
    </Txt>
    <Txt x={262} y={160} fill={MUTE} size={8.5}>
      permukaan keras
    </Txt>
  </Frame>
);

export const waveformScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={88} color={C2} opacity={0.16} />
    <rect x="22" y="38" width="132" height="76" rx="14" fill="#241242" stroke={C1} strokeOpacity="0.45" />
    <path d={wavePath(32, 144, 76, 20, 2.2)} fill="none" stroke={C1} strokeWidth="2.4" />
    <path d={wavePath(32, 144, 76, 8, 5.4)} fill="none" stroke={C2} strokeWidth="1.6" opacity="0.85" />
    <Txt x={88} y={128} fill={C1} size={9.5}>
      gitar
    </Txt>
    <rect x="166" y="38" width="132" height="76" rx="14" fill="#241242" stroke={WARM} strokeOpacity="0.45" />
    <path d={wavePath(176, 288, 76, 20, 2.2)} fill="none" stroke={WARM} strokeWidth="2.4" />
    <path d={wavePath(176, 288, 76, 11, 3.3)} fill="none" stroke={C2} strokeWidth="1.6" opacity="0.85" />
    <path d={wavePath(176, 288, 76, 5, 7.2)} fill="none" stroke={C1} strokeWidth="1.4" opacity="0.8" />
    <Txt x={232} y={128} fill={WARM} size={9.5}>
      piano
    </Txt>
    <Pill x={82} y={144} w={156} label="timbre = bentuk gelombang" color={C1} size={9} />
    <Txt x={160} y={34} fill={MUTE} size={9}>
      nada sama, sumber berbeda
    </Txt>
  </Frame>
);

export const ultrasoundScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={100} cy={84} r={72} color={C1} opacity={0.24} />
    <path d="M62 92 Q44 74 50 48 Q74 60 84 82 Z" fill="#7c3aed" stroke={C1} strokeOpacity="0.55" />
    <path d="M138 92 Q156 74 150 48 Q126 60 116 82 Z" fill="#7c3aed" stroke={C1} strokeOpacity="0.55" />
    <ellipse cx="100" cy="92" rx="18" ry="24" fill="#a78bfa" />
    <path d="M86 70 L82 52 L94 64 Z M114 70 L118 52 L106 64 Z" fill="#a78bfa" />
    <circle cx="93" cy="88" r="3" fill="#1e1b4b" />
    <circle cx="107" cy="88" r="3" fill="#1e1b4b" />
    <path d="M94 100 Q100 105 106 100" fill="none" stroke="#1e1b4b" strokeWidth="1.8" strokeLinecap="round" />
    {[22, 38, 54].map((r, i) => (
      <path key={r} d={`M ${124 + r * 0.5} ${84 - r} A ${r} ${r} 0 0 1 ${124 + r * 0.5} ${84 + r}`} fill="none" stroke={WARM} strokeWidth="2.2" opacity={0.9 - i * 0.2} strokeLinecap="round" />
    ))}
    <path d="M244 68 q10 -10 20 -4 l-6 8 l8 4 q-8 10 -20 6 q-8 -4 -2 -14 z" fill={C1} opacity="0.9" />
    <line x1="266" y1="62" x2="280" y2="52" stroke={C1} strokeWidth="1.4" opacity="0.6" />
    <Txt x={242} y={104} fill={C1} size={9.5}>
      pantulan ultrasonik
    </Txt>
    <Pill x={196} y={140} w={108} label="ekolokasi kelelawar" color={WARM} h={20} size={9} />
    <Txt x={66} y={130} fill={MUTE} size={9}>
      &gt; 20.000 Hz
    </Txt>
    <Txt x={66} y={156} fill={C1} size={9.5}>
      dimanfaatkan USG
    </Txt>
  </Frame>
);

export const bunyiScenes: Record<string, SceneFn> = {
  "frequency-scale": frequencyScaleScene,
  "speaker-wave": speakerWaveScene,
  "thunder-distance": thunderDistanceScene,
  "db-meter": dbMeterScene,
  doppler: dopplerScene,
  "reverb-room": reverbRoomScene,
  "echo-cliff": echoCliffScene,
  "intensity-sphere": intensitySphereScene,
  "pitch-compare": pitchCompareScene,
  "sound-reflection": soundReflectionScene,
  waveform: waveformScene,
  ultrasound: ultrasoundScene,
};
