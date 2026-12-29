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

const P = PALETTES.suhu;
const HOT = "#fb7185";
const WARM = "#fdba74";
const GOLD = "#fde68a";
const COLD = "#7dd3fc";
const MUTE = "#d4b9be";
const WHITE = "#fff1f2";

function Frame({ uid, children }: { uid: string; children: ReactNode }) {
  return (
    <>
      <Backdrop uid={uid} {...P} />
      {children}
    </>
  );
}

function Flame({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 q-10 -8 -6 -20 q2 6 7 4 q-4 -12 5 -24 q2 12 9 18 q6 10 -2 22 z" fill={WARM} />
      <path d="M1 0 q-5 -5 -3 -12 q3 4 5 1 q0 -6 3 -10 q3 8 2 12 q1 6 -4 9 z" fill={GOLD} />
    </g>
  );
}

function FlameWaves({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={WARM} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.75">
      <path d={`M${x - 10} ${y} q5 -7 10 0 t10 0`} />
      <path d={`M${x - 6} ${y - 10} q5 -7 10 0 t10 0`} opacity="0.6" />
      <path d={`M${x - 14} ${y + 9} q5 -7 10 0 t10 0`} opacity="0.5" />
    </g>
  );
}

function Thermometer({
  x,
  y,
  level,
  color,
  h = 64,
}: {
  x: number;
  y: number;
  level: number;
  color: string;
  h?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width="12" height={h} rx="6" fill="#3b1a22" stroke={color} strokeOpacity="0.5" />
      <rect x={x + 3} y={y + h - 16 - (h - 26) * level} width="6" height={(h - 26) * level + 14} rx="3" fill={color} />
      <circle cx={x + 6} cy={y + h + 8} r="10" fill={color} />
      <circle cx={x + 6} cy={y + h + 8} r="5" fill="#ffffff" opacity="0.25" />
    </g>
  );
}

export const heatFlowScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={70} cy={88} r={62} color={HOT} opacity={0.28} />
    <Glow uid={uid} cx={250} cy={88} r={54} color={COLD} opacity={0.24} />
    <rect x="36" y="64" width="62" height="56" rx="12" fill={HOT} fillOpacity="0.3" stroke={HOT} strokeWidth="2" />
    <Txt x={67} y={98} fill="#ffe4e6" size={12} weight={700}>
      panas
    </Txt>
    <rect x="222" y="64" width="62" height="56" rx="12" fill={COLD} fillOpacity="0.26" stroke={COLD} strokeWidth="2" />
    <Txt x={253} y={98} fill="#e0f2fe" size={12} weight={700}>
      dingin
    </Txt>
    <Arrow x1={104} y1={92} x2={212} y2={92} color={GOLD} width={3} />
    <Txt x={160} y={78} fill={GOLD} size={12} weight={700}>
      kalor Q
    </Txt>
    <Txt x={160} y={126} fill={MUTE} size={9}>
      suhu tinggi → suhu rendah
    </Txt>
    <Pill x={118} y={144} w={84} label="satuan joule" color={GOLD} h={20} size={9} />
  </Frame>
);

export const specificHeatScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={96} cy={90} r={64} color={COLD} opacity={0.18} />
    <Glow uid={uid} cx={224} cy={90} r={64} color={WARM} opacity={0.24} />
    <path d="M56 70 h72 v46 q0 12 -12 12 h-48 q-12 0 -12 -12 z" fill="#2a0e16" stroke={COLD} strokeWidth="2" />
    <rect x="60" y="90" width="64" height="26" fill={COLD} fillOpacity="0.35" />
    <Thermometer x={140} y={52} level={0.35} color={COLD} h={54} />
    <path d="M186 70 h72 v46 q0 12 -12 12 h-48 q-12 0 -12 -12 z" fill="#2a0e16" stroke={WARM} strokeWidth="2" />
    <rect x="190" y="82" width="64" height="34" fill={WARM} fillOpacity="0.4" />
    <Thermometer x={270} y={52} level={0.82} color={HOT} h={54} />
    <Txt x={92} y={150} fill={COLD} size={9.5} weight={700}>
      air · c besar
    </Txt>
    <Txt x={222} y={150} fill={WARM} size={9.5} weight={700}>
      pasir · c kecil
    </Txt>
    <Txt x={156} y={170} fill={MUTE} size={8.5}>
      kalor sama → pasir lebih cepat panas
    </Txt>
  </Frame>
);

export const meltingScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={150} cy={92} r={72} color={COLD} opacity={0.2} />
    <ellipse cx="150" cy="132" rx="100" ry="16" fill="#2a0e16" stroke={COLD} strokeOpacity="0.4" />
    <path d="M84 116 q66 22 132 0 q-6 22 -66 22 q-60 0 -66 -22 z" fill={COLD} fillOpacity="0.35" />
    <rect x="102" y="72" width="36" height="36" rx="8" fill={COLD} fillOpacity="0.45" stroke={COLD} strokeWidth="1.8" />
    <rect x="146" y="66" width="32" height="32" rx="8" fill={COLD} fillOpacity="0.45" stroke={COLD} strokeWidth="1.8" transform="rotate(12 162 82)" />
    <rect x="124" y="98" width="26" height="22" rx="7" fill={COLD} fillOpacity="0.55" stroke={COLD} strokeWidth="1.6" />
    <FlameWaves x={246} y={98} />
    <Txt x={66} y={84} fill={COLD} size={10}>
      0 °C
    </Txt>
    <Pill x={186} y={130} w={100} label="padat → cair" color={GOLD} h={20} size={9} />
    <Txt x={160} y={170} fill={MUTE} size={9}>
      es menyerap kalor lebur
    </Txt>
  </Frame>
);

export const boilingScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={140} cy={92} r={72} color={HOT} opacity={0.22} />
    <rect x="78" y="78" width="112" height="54" rx="10" fill="#2a0e16" stroke={WARM} strokeWidth="2" />
    <rect x="82" y="100" width="104" height="28" rx="6" fill={HOT} fillOpacity="0.32" />
    <rect x="70" y="72" width="128" height="8" rx="4" fill={WARM} opacity="0.8" />
    <circle cx="110" cy="112" r="4" fill={COLD} fillOpacity="0.7" />
    <circle cx="134" cy="104" r="5" fill={COLD} fillOpacity="0.7" />
    <circle cx="158" cy="114" r="4" fill={COLD} fillOpacity="0.7" />
    <circle cx="140" cy="120" r="3" fill={COLD} fillOpacity="0.7" />
    <FlameWaves x={110} y={64} />
    <FlameWaves x={152} y={58} />
    <Flame x={134} y={162} s={0.9} />
    <Txt x={236} y={96} fill={HOT} size={13} weight={700}>
      100 °C
    </Txt>
    <Txt x={236} y={112} fill={MUTE} size={9}>
      air mendidih
    </Txt>
    <Pill x={198} y={128} w={98} label="cair → gas" color={GOLD} h={20} size={9} />
    <Txt x={46} y={162} fill={MUTE} size={9}>
      suhu tetap
    </Txt>
  </Frame>
);

export const thermalEquilibriumScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={82} color={WARM} opacity={0.2} />
    <path d="M56 62 h68 v58 q0 12 -12 12 h-44 q-12 0 -12 -12 z" fill="#2a0e16" stroke={HOT} strokeWidth="2" />
    <rect x="60" y="88" width="60" height="40" fill={HOT} fillOpacity="0.34" />
    <path d="M196 62 h68 v58 q0 12 -12 12 h-44 q-12 0 -12 -12 z" fill="#2a0e16" stroke={COLD} strokeWidth="2" />
    <rect x="200" y="88" width="60" height="40" fill={COLD} fillOpacity="0.3" />
    <line x1="128" y1="96" x2="192" y2="96" stroke={GOLD} strokeWidth="2.4" />
    <Arrow x1={128} y1={88} x2={150} y2={88} color={GOLD} width={2} />
    <Arrow x1={192} y1={104} x2={170} y2={104} color={GOLD} width={2} />
    <Txt x={160} y={78} fill={GOLD} size={9}>
      kalor
    </Txt>
    <circle cx="160" cy="46" r="19" fill="#2a0e16" stroke={GOLD} strokeWidth="2" />
    <Txt x={160} y={51} fill={GOLD} size={14} weight={700}>
      =
    </Txt>
    <Txt x={90} y={152} fill={HOT} size={9.5}>
      T awal tinggi
    </Txt>
    <Txt x={230} y={152} fill={COLD} size={9.5}>
      T awal rendah
    </Txt>
    <Txt x={160} y={172} fill={GOLD} size={9.5} weight={700}>
      kesetimbangan termal: suhu akhir sama
    </Txt>
  </Frame>
);

export const conductionScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={70} cy={92} r={54} color={HOT} opacity={0.34} />
    <rect x="66" y="80" width="196" height="26" rx="13" fill={WARM} opacity="0.65" />
    <rect x="168" y="80" width="94" height="26" rx="13" fill={COLD} opacity="0.3" />
    {Array.from({ length: 9 }).map((_, i) => {
      const cx = 86 + i * 21;
      const amp = 7 - i * 0.55;
      return (
        <g key={i}>
          <circle cx={cx} cy="93" r="5.5" fill={i < 4 ? HOT : i < 7 ? WARM : COLD} />
          <line x1={cx + 7} y1={93 - amp} x2={cx + 7} y2={93 + amp} stroke={GOLD} strokeWidth="1.3" opacity={0.6} />
        </g>
      );
    })}
    <Flame x={44} y={110} s={1} />
    <Txt x={160} y={56} fill={GOLD} size={10}>
      energi getar berpindah antartikel
    </Txt>
    <Txt x={160} y={134} fill={MUTE} size={9}>
      partikel tidak ikut berpindah tempat
    </Txt>
    <Pill x={106} y={148} w={108} label="konduksi · logam" color={WARM} h={20} size={9} />
  </Frame>
);

export const convectionScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={100} r={70} color={HOT} opacity={0.2} />
    <rect x="86" y="58" width="148" height="86" rx="14" fill="#2a0e16" stroke={WARM} strokeWidth="2" />
    <rect x="92" y="96" width="136" height="42" rx="10" fill={HOT} fillOpacity="0.28" />
    <path d="M160 134 C 140 114, 144 84, 160 68" fill="none" stroke={HOT} strokeWidth="2.8" strokeLinecap="round" />
    <polygon points="160,62 153,72 166,71" fill={HOT} />
    <path d="M110 68 C 98 88, 102 114, 118 132" fill="none" stroke={COLD} strokeWidth="2.6" strokeLinecap="round" />
    <polygon points="120,136 110,130 121,126" fill={COLD} />
    <path d="M210 68 C 222 88, 218 114, 202 132" fill="none" stroke={COLD} strokeWidth="2.6" strokeLinecap="round" />
    <polygon points="200,136 210,130 199,126" fill={COLD} />
    <circle cx="160" cy="112" r="4" fill={GOLD} />
    <circle cx="146" cy="120" r="3" fill={GOLD} />
    <circle cx="174" cy="122" r="3" fill={GOLD} />
    <Flame x={160} y={172} s={0.8} />
    <Txt x={160} y={44} fill={HOT} size={9.5}>
      air panas naik
    </Txt>
    <Txt x={50} y={90} fill={COLD} size={9}>
      dingin
    </Txt>
    <Txt x={50} y={102} fill={COLD} size={9}>
      turun
    </Txt>
    <Txt x={270} y={96} fill={MUTE} size={9} anchor="end">
      partikel
    </Txt>
    <Txt x={270} y={108} fill={MUTE} size={9} anchor="end">
      ikut pindah
    </Txt>
  </Frame>
);

export const expansionScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={44} r={54} color={GOLD} opacity={0.34} />
    <circle cx="58" cy="44" r="17" fill={GOLD} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <line key={i} x1={58 + Math.cos(a) * 22} y1={44 + Math.sin(a) * 22} x2={58 + Math.cos(a) * 28} y2={44 + Math.sin(a) * 28} stroke={GOLD} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      );
    })}
    <rect x="24" y="110" width="124" height="20" rx="5" fill="#8a8f9c" stroke={WHITE} strokeOpacity="0.4" />
    <rect x="172" y="110" width="124" height="20" rx="5" fill="#8a8f9c" stroke={WHITE} strokeOpacity="0.4" />
    {Array.from({ length: 7 }).map((_, i) => (
      <line key={i} x1={38 + i * 16} y1="122" x2={38 + i * 16} y2="132" stroke="#4b5563" strokeWidth="2" />
    ))}
    {Array.from({ length: 7 }).map((_, i) => (
      <line key={`r${i}`} x1={186 + i * 16} y1="122" x2={186 + i * 16} y2="132" stroke="#4b5563" strokeWidth="2" />
    ))}
    <rect x="148" y="108" width="24" height="24" rx="4" fill="#2a0e16" stroke={GOLD} strokeWidth="1.6" strokeDasharray="3 3" />
    <Arrow x1={124} y1={100} x2={144} y2={100} color={GOLD} width={2} />
    <Arrow x1={196} y1={100} x2={176} y2={100} color={GOLD} width={2} />
    <Txt x={160} y={98} fill={GOLD} size={9.5}>
      celah muai
    </Txt>
    <Txt x={160} y={156} fill={MUTE} size={9}>
      rel memuai saat panas → butuh celah agar tidak melengkung
    </Txt>
    <Pill x={106} y={162} w={108} label="ΔL = L₀ × α × ΔT" color={GOLD} h={16} size={8} />
  </Frame>
);

export const heatTransferScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={80} r={86} color={WARM} opacity={0.16} />
    {[
      { x: 24, label: "konduksi", color: WARM },
      { x: 118, label: "konveksi", color: HOT },
      { x: 212, label: "radiasi", color: GOLD },
    ].map((item) => (
      <g key={item.label}>
        <rect x={item.x} y="40" width="84" height="96" rx="14" fill="#2a0e16" stroke={item.color} strokeOpacity="0.45" strokeWidth="1.6" />
        <Txt x={item.x + 42} y={156} fill={item.color} size={10} weight={700}>
          {item.label}
        </Txt>
      </g>
    ))}
    <rect x="38" y="76" width="56" height="10" rx="5" fill={WARM} />
    <rect x="38" y="76" width="20" height="10" rx="5" fill={HOT} />
    <path d="M46 104 q6 -8 12 0 t12 0 t12 0" fill="none" stroke={WARM} strokeWidth="1.6" opacity="0.7" />
    <rect x="134" y="92" width="52" height="26" rx="7" fill={HOT} fillOpacity="0.3" stroke={HOT} />
    <path d="M160 120 C 150 108 152 96 160 86" fill="none" stroke={HOT} strokeWidth="2.2" />
    <path d="M138 88 C 132 98 132 110 140 118" fill="none" stroke={COLD} strokeWidth="2" />
    <path d="M182 88 C 188 98 188 110 180 118" fill="none" stroke={COLD} strokeWidth="2" />
    <circle cx="254" cy="94" r="16" fill={HOT} fillOpacity="0.4" stroke={GOLD} strokeWidth="1.8" />
    <path d="M254 70 q-8 10 0 16 t0 18 t0 16" fill="none" stroke={GOLD} strokeWidth="2" strokeDasharray="4 3" />
    <path d="M232 88 q-6 8 0 16 M276 88 q6 8 0 16" fill="none" stroke={GOLD} strokeWidth="1.6" opacity="0.7" />
    <Txt x={160} y={170} fill={MUTE} size={9}>
      tiga cara kalor berpindah dari suhu tinggi ke rendah
    </Txt>
  </Frame>
);

export const radiationScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={74} cy={110} r={68} color={HOT} opacity={0.36} />
    <rect x="36" y="126" width="76" height="10" rx="5" fill="#5b3a2a" transform="rotate(-14 74 131)" />
    <Flame x={58} y={132} s={1.1} />
    <Flame x={76} y={134} s={1.3} />
    <Flame x={94} y={132} s={1} />
    {[0, 1, 2, 3].map((i) => (
      <path
        key={i}
        d={`M ${124 + i * 10} ${112 - i * 10} q 10 8 20 0 t 20 0 t 20 0`}
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
        opacity={0.85 - i * 0.15}
        transform={`rotate(${-18 + i * 12} 160 100)`}
      />
    ))}
    <path d="M232 104 q12 -18 26 -4 l-8 14 l12 6 q-10 18 -26 10 q-10 -8 -4 -26 z" fill={WARM} fillOpacity="0.85" stroke={GOLD} strokeWidth="1.6" />
    <line x1="252" y1="108" x2="270" y2="86" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
    <Txt x={246} y={150} fill={GOLD} size={9.5}>
      hangat tanpa menyentuh
    </Txt>
    <Pill x={98} y={150} w={72} label="radiasi" color={GOLD} h={20} size={9} />
    <Txt x={160} y={38} fill={MUTE} size={9.5}>
      gelombang inframerah · tanpa medium
    </Txt>
  </Frame>
);

export const thermometerScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={78} color={HOT} opacity={0.18} />
    <rect x="144" y="26" width="28" height="116" rx="14" fill="#2a0e16" stroke={WHITE} strokeOpacity="0.45" strokeWidth="2" />
    <rect x="153" y="78" width="10" height="58" rx="5" fill={HOT} />
    <circle cx="158" cy="142" r="20" fill="#2a0e16" stroke={WHITE} strokeOpacity="0.45" strokeWidth="2" />
    <circle cx="158" cy="142" r="15" fill={HOT} />
    <circle cx="153" cy="136" r="4" fill="#ffffff" opacity="0.35" />
    {Array.from({ length: 13 }).map((_, i) => (
      <g key={i}>
        <line x1="176" y1={38 + i * 7.5} x2={i % 3 === 0 ? 188 : 183} y2={38 + i * 7.5} stroke={MUTE} strokeWidth="1.4" opacity="0.7" />
        {i % 3 === 0 && (
          <Txt x={194} y={41.5 + i * 7.5} fill={MUTE} size={8} anchor="start">
            {i === 0 ? "100" : i === 6 ? "50" : i === 12 ? "0" : ""}
          </Txt>
        )}
      </g>
    ))}
    <Txt x={158} y={20} fill={WHITE} size={11} weight={700}>
      °C
    </Txt>
    <g transform="translate(70 54)">
      <circle r="18" fill={GOLD} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * 23} y1={Math.sin(a) * 23} x2={Math.cos(a) * 29} y2={Math.sin(a) * 29} stroke={GOLD} strokeWidth="2" strokeLinecap="round" opacity="0.8" />;
      })}
    </g>
    <Txt x={70} y={108} fill={GOLD} size={9}>
      panas
    </Txt>
    <g transform="translate(70 142)" stroke={COLD} strokeWidth="2" strokeLinecap="round" opacity="0.85">
      <line x1="-10" y1="0" x2="10" y2="0" />
      <line x1="0" y1="-10" x2="0" y2="10" />
      <line x1="-7" y1="-7" x2="7" y2="7" />
      <line x1="7" y1="-7" x2="-7" y2="7" />
    </g>
    <Txt x={70} y={166} fill={COLD} size={9}>
      dingin
    </Txt>
    <Pill x={226} y={64} w={76} label="suhu" color={WHITE} h={20} size={9} />
    <Txt x={264} y={108} fill={MUTE} size={8.5}>
      satuan: K, °C, °F
    </Txt>
  </Frame>
);

export const statesScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={88} color={COLD} opacity={0.14} />
    {[
      { x: 22, label: "padat", color: COLD },
      { x: 114, label: "cair", color: WARM },
      { x: 206, label: "gas", color: HOT },
    ].map((item) => (
      <g key={item.label}>
        <rect x={item.x} y="36" width="86" height="94" rx="14" fill="#2a0e16" stroke={item.color} strokeOpacity="0.45" strokeWidth="1.6" />
        <Txt x={item.x + 43} y={148} fill={item.color} size={11} weight={700}>
          {item.label}
        </Txt>
      </g>
    ))}
    {Array.from({ length: 9 }).map((_, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      return <circle key={i} cx={45 + col * 20} cy={62 + row * 20} r="7" fill={COLD} opacity="0.85" />;
    })}
    {[
      [134, 62],
      [156, 58],
      [178, 66],
      [142, 84],
      [166, 86],
      [186, 96],
      [130, 104],
      [154, 108],
      [176, 114],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="7" fill={WARM} opacity="0.85" />
    ))}
    {[
      [222, 54],
      [252, 62],
      [276, 52],
      [232, 86],
      [266, 88],
      [246, 112],
      [224, 116],
      [282, 112],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r="6" fill={HOT} opacity="0.85" />
        <line x1={cx + 8} y1={cy - 4} x2={cx + 15} y2={cy - 8} stroke={HOT} strokeWidth="1.6" opacity="0.5" strokeLinecap="round" />
      </g>
    ))}
    <Txt x={160} y={170} fill={MUTE} size={9}>
      partikel rapat → renggang seiring menerima kalor
    </Txt>
  </Frame>
);

export const suhuScenes: Record<string, SceneFn> = {
  "heat-flow": heatFlowScene,
  "specific-heat": specificHeatScene,
  melting: meltingScene,
  boiling: boilingScene,
  "thermal-equilibrium": thermalEquilibriumScene,
  conduction: conductionScene,
  convection: convectionScene,
  expansion: expansionScene,
  "heat-transfer": heatTransferScene,
  radiation: radiationScene,
  thermometer: thermometerScene,
  states: statesScene,
};
