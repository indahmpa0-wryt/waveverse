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

const P = PALETTES.listrik;
const C1 = "#93c5fd";
const C2 = "#a5b4fc";
const GOLD = "#fde047";
const RED = "#fb7185";
const CYAN = "#67e8f9";
const MUTE = "#93a4c8";
const INK = "#0b1736";

function Frame({ uid, children }: { uid: string; children: ReactNode }) {
  return (
    <>
      <Backdrop uid={uid} {...P} />
      {children}
    </>
  );
}

function Battery({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const mid = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={mid - 9} stroke={cable()} strokeWidth="2.6" />
      <line x1={x} y1={mid + 9} x2={x} y2={y2} stroke={cable()} strokeWidth="2.6" />
      <line x1={x - 14} y1={mid - 9} x2={x + 14} y2={mid - 9} stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      <line x1={x - 8} y1={mid + 9} x2={x + 8} y2={mid + 9} stroke={C1} strokeWidth="5" strokeLinecap="round" />
      <line x1={x - 14} y1={mid} x2={x + 14} y2={mid} stroke={MUTE} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
    </g>
  );
}

function cable() {
  return "#bcd3fb";
}

function Lamp({
  uid,
  x,
  y,
  r = 16,
  glow = true,
  label,
}: {
  uid: string;
  x: number;
  y: number;
  r?: number;
  glow?: boolean;
  label?: string;
}) {
  return (
    <g>
      {glow && <Glow uid={uid} cx={x} cy={y} r={r * 2.6} color={GOLD} opacity={0.34} />}
      <circle cx={x} cy={y} r={r} fill={glow ? GOLD : "#1b2a52"} fillOpacity={glow ? 0.28 : 1} stroke={glow ? GOLD : MUTE} strokeWidth="2.4" />
      <path d={`M ${x - r * 0.42} ${y - r * 0.18} L ${x - r * 0.1} ${y - r * 0.18} L ${x - r * 0.26} ${y + r * 0.2} L ${x + r * 0.08} ${y - r * 0.42} L ${x + r * 0.14} ${y + r * 0.02} L ${x + r * 0.44} ${y + r * 0.02}`} fill="none" stroke={glow ? GOLD : MUTE} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {label && (
        <Txt x={x} y={y + r + 14} fill={MUTE} size={9}>
          {label}
        </Txt>
      )}
    </g>
  );
}

export const currentScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={230} cy={92} r={64} color={GOLD} opacity={0.24} />
    <rect x="58" y="52" width="200" height="80" rx="22" fill="none" stroke={C1} strokeWidth="2.6" />
    <Battery x={58} y1={132} y2={52} />
    <circle cx="258" cy="92" r="31" fill="#0c2149" />
    <Lamp uid={`${uid}-lamp`} x={258} y={92} r={18} label="lampu" />
    {[92, 118, 144, 170, 196, 222].map((x) => (
      <circle key={x} cx={x} cy="132" r="4" fill={CYAN} opacity="0.85" />
    ))}
    <Arrow x1={90} y1={80} x2={200} y2={80} color={CYAN} width={2.2} />
    <Txt x={145} y={70} fill={CYAN} size={11} weight={700}>
      arus listrik I
    </Txt>
    <Txt x={145} y={106} fill={MUTE} size={9}>
      elektron mengalir di penghantar
    </Txt>
    <Pill x={108} y={146} w={98} label="I = Q / t (ampere)" color={CYAN} size={9} />
    <Txt x={160} y={30} fill={C1} size={9.5}>
      arus konvensional berlawanan arah elektron
    </Txt>
  </Frame>
);

export const powerElectricScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={112} cy={84} r={74} color={GOLD} opacity={0.34} />
    <path d="M112 42 a28 28 0 0 0 -16 50 v14 a9 9 0 0 0 9 9 h14 a9 9 0 0 0 9 -9 v-14 a28 28 0 0 0 -16 -50 z" fill={GOLD} fillOpacity="0.88" stroke="#fef9c3" strokeWidth="1.6" />
    <path d="M106 92 l10 0 l-5 12 l12 0 l-9 20" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return <line key={deg} x1={112 + Math.cos(a) * 44} y1={74 + Math.sin(a) * 44} x2={112 + Math.cos(a) * 54} y2={74 + Math.sin(a) * 54} stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />;
    })}
    <rect x="196" y="58" width="92" height="66" rx="14" fill="#0b1d44" stroke={C1} strokeOpacity="0.5" strokeWidth="1.8" />
    <Txt x={242} y={84} fill={GOLD} size={16} weight={700}>
      20 W
    </Txt>
    <Txt x={242} y={100} fill={MUTE} size={8.5}>
      energi listrik → cahaya
    </Txt>
    <Txt x={242} y={112} fill={C1} size={8.5}>
      tiap detik
    </Txt>
    <Pill x={102} y={140} w={116} label="P = V × I" color={CYAN} />
    <Txt x={160} y={172} fill={MUTE} size={9}>
      daya listrik = laju pemakaian energi
    </Txt>
  </Frame>
);

export const electromagnetScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={110} cy={90} r={70} color={CYAN} opacity={0.24} />
    <rect x="52" y="52" width="188" height="18" rx="9" fill="#9aa8c7" />
    <polygon points="240,52 268,61 240,70" fill="#cbd5e1" />
    {Array.from({ length: 8 }).map((_, i) => (
      <path key={i} d={`M ${72 + i * 21} 46 q10 26 0 48`} fill="none" stroke={GOLD} strokeWidth="3.4" strokeLinecap="round" />
    ))}
    <line x1="72" y1="92" x2="72" y2="132" stroke={GOLD} strokeWidth="2.6" />
    <line x1="218" y1="94" x2="218" y2="132" stroke={GOLD} strokeWidth="2.6" />
    <line x1="72" y1="132" x2="112" y2="132" stroke={cable()} strokeWidth="2.6" />
    <line x1="150" y1="132" x2="218" y2="132" stroke={cable()} strokeWidth="2.6" />
    <line x1="120" y1="132" x2="142" y2="132" stroke={GOLD} strokeWidth="3" />
    <line x1="118" y1="123" x2="118" y2="141" stroke={C1} strokeWidth="4" />
    <line x1="140" y1="123" x2="140" y2="141" stroke={C1} strokeWidth="4" />
    <path d="M270 50 q14 6 0 12 M270 66 q12 6 0 12 M270 82 q10 5 0 10" fill="none" stroke={GOLD} strokeWidth="1.8" opacity="0.6" strokeLinecap="round" />
    <ellipse cx="284" cy="64" rx="7" ry="3.4" fill="none" stroke={CYAN} strokeWidth="1.8" />
    <ellipse cx="286" cy="90" rx="7" ry="3.4" fill="none" stroke={CYAN} strokeWidth="1.8" />
    <ellipse cx="278" cy="112" rx="6" ry="3" fill="none" stroke={CYAN} strokeWidth="1.6" opacity="0.8" />
    <Txt x={160} y={36} fill={C1} size={9.5}>
      kumparan kawat berarus pada inti besi
    </Txt>
    <Pill x={200} y={146} w={96} label="elektromagnet" color={GOLD} h={20} size={9} />
    <Txt x={24} y={158} fill={MUTE} size={8.5} anchor="start">
      arus mengalir → paku menjadi magnet
    </Txt>
  </Frame>
);

export const lorentzScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={84} r={78} color={CYAN} opacity={0.16} />
    <rect x="36" y="52" width="52" height="74" rx="10" fill={RED} fillOpacity="0.34" stroke={RED} strokeWidth="2" />
    <rect x="232" y="52" width="52" height="74" rx="10" fill={C1} fillOpacity="0.34" stroke={C1} strokeWidth="2" />
    <Txt x={62} y={84} fill="#ffe4e6" size={13} weight={700}>
      U
    </Txt>
    <Txt x={62} y={98} fill="#ffe4e6" size={8.5}>
      utara
    </Txt>
    <Txt x={258} y={84} fill="#e0f2fe" size={13} weight={700}>
      S
    </Txt>
    <Txt x={258} y={98} fill="#e0f2fe" size={8.5}>
      selatan
    </Txt>
    <line x1="96" y1="74" x2="224" y2="74" stroke={C2} strokeWidth="1.8" strokeDasharray="4 5" opacity="0.7" />
    <line x1="96" y1="104" x2="224" y2="104" stroke={C2} strokeWidth="1.8" strokeDasharray="4 5" opacity="0.7" />
    <line x1="88" y1="90" x2="232" y2="90" stroke={GOLD} strokeWidth="4.4" strokeLinecap="round" />
    <Arrow x1={100} y1={90} x2={150} y2={90} color={GOLD} width={2.4} />
    <Txt x={152} y={116} fill={GOLD} size={9.5}>
      arus I
    </Txt>
    <Arrow x1={160} y1={86} x2={160} y2={34} color={RED} width={2.8} />
    <Txt x={182} y={40} fill={RED} size={10.5} weight={700}>
      gaya Lorentz F
    </Txt>
    <Pill x={102} y={140} w={116} label="F = B × I × L" color={GOLD} />
    <Txt x={160} y={170} fill={MUTE} size={8.5}>
      arah F tegak lurus arus dan medan magnet
    </Txt>
  </Frame>
);

export const resistorScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={78} color={GOLD} opacity={0.16} />
    <line x1="28" y1="82" x2="92" y2="82" stroke={cable()} strokeWidth="2.8" />
    <line x1="228" y1="82" x2="292" y2="82" stroke={cable()} strokeWidth="2.8" />
    <rect x="92" y="56" width="136" height="52" rx="16" fill="#c8b08a" stroke="#f5e6c8" strokeWidth="2" />
    <rect x="108" y="56" width="10" height="52" fill={RED} opacity="0.85" />
    <rect x="134" y="56" width="10" height="52" fill={C2} opacity="0.9" />
    <rect x="170" y="56" width="10" height="52" fill={GOLD} opacity="0.9" />
    <rect x="196" y="56" width="10" height="52" fill={CYAN} opacity="0.8" />
    <Txt x={160} y={86} fill={INK} size={14} weight={700}>
      100 Ω
    </Txt>
    <polyline points="46,130 62,130 68,118 78,142 88,118 98,142 108,118 118,142 128,118 138,142 148,130 274,130" fill="none" stroke={C1} strokeWidth="2.4" strokeLinejoin="round" />
    <Txt x={160} y={158} fill={C1} size={9.5}>
      simbol resistor
    </Txt>
    <Pill x={196} y={24} w={82} label="R = V / I" color={GOLD} h={20} size={9.5} />
    <Txt x={60} y={46} fill={MUTE} size={9}>
      menghambat arus
    </Txt>
  </Frame>
);

export const kirchhoffScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={78} color={CYAN} opacity={0.18} />
    <circle cx="160" cy="88" r="12" fill={CYAN} />
    <Txt x={160} y={93} fill={INK} size={11} weight={700}>
      A
    </Txt>
    <line x1="40" y1="88" x2="148" y2="88" stroke={CYAN} strokeWidth="3.4" strokeLinecap="round" />
    <Arrow x1={62} y1={88} x2={118} y2={88} color={CYAN} width={2.4} />
    <Txt x={74} y={72} fill={CYAN} size={11} weight={700}>
      2 A
    </Txt>
    <path d="M172 90 q40 6 74 30 l36 22" fill="none" stroke={GOLD} strokeWidth="3.4" strokeLinecap="round" />
    <Arrow x1={204} y1={106} x2={236} y2={126} color={GOLD} width={2.2} />
    <Txt x={246} y={104} fill={GOLD} size={10.5} weight={700}>
      1,5 A
    </Txt>
    <path d="M170 80 q34 -12 50 -34 l20 -22" fill="none" stroke={C2} strokeWidth="3.4" strokeLinecap="round" />
    <Arrow x1={196} y1={68} x2={220} y2={46} color={C2} width={2.2} />
    <Txt x={210} y={32} fill={C2} size={10.5} weight={700}>
      0,5 A
    </Txt>
    <Txt x={64} y={122} fill={MUTE} size={9} anchor="start">
      arus masuk
    </Txt>
    <Txt x={304} y={160} fill={MUTE} size={9} anchor="end">
      arus keluar
    </Txt>
    <Pill x={62} y={140} w={140} label="ΣI masuk = ΣI keluar" color={CYAN} size={9} />
  </Frame>
);

export const ohmsLawScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={92} r={76} color={GOLD} opacity={0.22} />
    <polygon points="160,38 86,140 234,140" fill="#0b1d44" stroke={C1} strokeWidth="2.6" strokeLinejoin="round" />
    <line x1="160" y1="88" x2="126" y2="140" stroke={C1} strokeWidth="1.8" opacity="0.55" />
    <line x1="160" y1="88" x2="194" y2="140" stroke={C1} strokeWidth="1.8" opacity="0.55" />
    <Txt x={160} y={82} fill={GOLD} size={22} weight={700}>
      V
    </Txt>
    <Txt x={129} y={129} fill={CYAN} size={17} weight={700}>
      I
    </Txt>
    <Txt x={194} y={129} fill={C2} size={17} weight={700}>
      R
    </Txt>
    <Txt x={40} y={72} fill={MUTE} size={9} anchor="start">
      tegangan
    </Txt>
    <Txt x={40} y={116} fill={MUTE} size={9} anchor="start">
      arus
    </Txt>
    <Txt x={40} y={128} fill={MUTE} size={9} anchor="start">
      hambatan
    </Txt>
    <Pill x={226} y={60} w={76} label="V = I × R" color={GOLD} />
    <Txt x={264} y={108} fill={C1} size={9}>
      segitiga Ohm
    </Txt>
    <Txt x={160} y={164} fill={MUTE} size={9}>
      tutup besaran yang dicari untuk melihat rumusnya
    </Txt>
  </Frame>
);

export const inductionScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={176} cy={84} r={74} color={RED} opacity={0.2} />
    <rect x="38" y="68" width="62" height="34" rx="6" fill={RED} fillOpacity="0.35" stroke={RED} strokeWidth="2" />
    <rect x="38" y="68" width="31" height="34" rx="6" fill={C1} fillOpacity="0.55" />
    <Txt x={53} y={90} fill="#eff6ff" size={11} weight={700}>
      U
    </Txt>
    <Txt x={84} y={90} fill="#ffe4e6" size={11} weight={700}>
      S
    </Txt>
    <Arrow x1={34} y1={118} x2={98} y2={118} color={GOLD} width={2.6} />
    <Txt x={66} y={136} fill={GOLD} size={9.5}>
      magnet digerakkan
    </Txt>
    {Array.from({ length: 6 }).map((_, i) => (
      <ellipse key={i} cx={142 + i * 12} cy="84" rx="7" ry="32" fill="none" stroke={GOLD} strokeWidth="3.2" />
    ))}
    <line x1="154" y1="116" x2="154" y2="144" stroke={cable()} strokeWidth="2.2" />
    <line x1="210" y1="116" x2="210" y2="144" stroke={cable()} strokeWidth="2.2" />
    <line x1="154" y1="144" x2="186" y2="144" stroke={cable()} strokeWidth="2.2" />
    <line x1="228" y1="144" x2="210" y2="144" stroke={cable()} strokeWidth="2.2" />
    <circle cx="207" cy="144" r="19" fill="#0b1d44" stroke={C1} strokeWidth="2" />
    <line x1="207" y1="144" x2="218" y2="132" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
    <Txt x={207} y={174} fill={MUTE} size={8}>
      galvanometer
    </Txt>
    <Txt x={176} y={42} fill={GOLD} size={9.5}>
      GGL induksi muncul saat fluks berubah
    </Txt>
    <Pill x={228} y={50} w={78} label="ε = −N ΔΦ/Δt" color={CYAN} h={20} size={8} />
  </Frame>
);

export const capacitorScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={92} r={78} color={CYAN} opacity={0.2} />
    <rect x="92" y="48" width="12" height="84" rx="5" fill={RED} fillOpacity="0.8" />
    <rect x="216" y="48" width="12" height="84" rx="5" fill={C1} fillOpacity="0.85" />
    <rect x="112" y="54" width="96" height="72" rx="8" fill={GOLD} fillOpacity="0.1" stroke={GOLD} strokeOpacity="0.4" strokeDasharray="4 4" />
    <Txt x={160} y={94} fill={MUTE} size={9}>
      dielektrik
    </Txt>
    {[64, 86, 108].map((y) => (
      <g key={y}>
        <line x1="110" y1={y} x2="150" y2={y} stroke={GOLD} strokeWidth="2" opacity="0.8" />
        <polygon points={`154,${y} 146,${y - 4} 146,${y + 4}`} fill={GOLD} />
      </g>
    ))}
    <Txt x={104} y={44} fill={RED} size={9}>
      +Q
    </Txt>
    <Txt x={216} y={44} fill={C1} size={9}>
      −Q
    </Txt>
    <line x1="98" y1="132" x2="98" y2="154" stroke={cable()} strokeWidth="2.4" />
    <line x1="222" y1="132" x2="222" y2="154" stroke={cable()} strokeWidth="2.4" />
    <line x1="98" y1="154" x2="146" y2="154" stroke={cable()} strokeWidth="2.4" />
    <line x1="222" y1="154" x2="174" y2="154" stroke={cable()} strokeWidth="2.4" />
    <line x1="146" y1="142" x2="146" y2="166" stroke={GOLD} strokeWidth="3" />
    <line x1="160" y1="145" x2="160" y2="163" stroke={C1} strokeWidth="5" />
    <line x1="174" y1="142" x2="174" y2="166" stroke={GOLD} strokeWidth="3" />
    <Pill x={244} y={64} w={62} label="C = Q / V" color={GOLD} h={20} size={8.5} />
    <Txt x={260} y={104} fill={C1} size={9}>
      menyimpan
    </Txt>
    <Txt x={260} y={116} fill={C1} size={9}>
      muatan
    </Txt>
  </Frame>
);

export const staticScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={124} cy={82} r={66} color={RED} opacity={0.24} />
    <ellipse cx="122" cy="80" rx="38" ry="46" fill={RED} fillOpacity="0.4" stroke={RED} strokeWidth="2" />
    <ellipse cx="114" cy="68" rx="12" ry="18" fill="#ffffff" opacity="0.16" />
    {[-16, 0, 16].map((dy) => (
      <Txt key={dy} x={122} y={86 + dy} fill="#ffe4e6" size={16} weight={700}>
        −
      </Txt>
    ))}
    <path d="M198 50 q-16 16 4 28 q16 10 4 28" fill="none" stroke="#fcd34d" strokeWidth="2" strokeLinecap="round" />
    <path d="M206 46 q-12 20 6 34 q14 12 2 30" fill="none" stroke="#fcd34d" strokeWidth="2" strokeLinecap="round" />
    <g fill={GOLD}>
      <rect x="212" y="84" width="10" height="5" rx="2" transform="rotate(24 217 86)" />
      <rect x="232" y="72" width="10" height="5" rx="2" transform="rotate(-18 237 74)" />
      <rect x="252" y="92" width="10" height="5" rx="2" transform="rotate(40 257 94)" />
      <rect x="270" y="76" width="8" height="4" rx="2" transform="rotate(10 274 78)" />
      <rect x="244" y="108" width="8" height="4" rx="2" transform="rotate(-30 248 110)" />
    </g>
    <Txt x={244} y={142} fill={GOLD} size={9.5}>
      kertas kecil tertarik
    </Txt>
    <Txt x={74} y={148} fill={MUTE} size={9}>
      balon digosok
    </Txt>
    <Pill x={104} y={152} w={112} label="listrik statis" color={RED} h={20} size={9} />
  </Frame>
);

export const magnetScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={146} cy={86} r={74} color={RED} opacity={0.2} />
    <path d="M76 120 V 74 a44 44 0 0 1 88 0 V 120 h-28 V 74 a16 16 0 0 0 -32 0 V 120 Z" fill={C1} fillOpacity="0.8" stroke="#dbeafe" strokeWidth="1.6" />
    <rect x="76" y="104" width="28" height="16" fill={RED} />
    <rect x="136" y="104" width="28" height="16" fill={RED} />
    <Txt x={64} y={118} fill="#ffe4e6" size={9} weight={700}>
      U
    </Txt>
    <Txt x={176} y={118} fill="#ffe4e6" size={9} weight={700}>
      S
    </Txt>
    <polyline points="190,62 232,62 248,74" fill="none" stroke={GOLD} strokeWidth="2" opacity="0.7" />
    <rect x="248" y="68" width="44" height="8" rx="4" fill="#cbd5e1" transform="rotate(12 270 72)" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${196 + i * 8} ${118 - i * 8}) rotate(${-20 + i * 22})`}>
        <ellipse cx="0" cy="0" rx="12" ry="4.5" fill="none" stroke={GOLD} strokeWidth="2.2" />
      </g>
    ))}
    <Txt x={160} y={156} fill={GOLD} size={9.5}>
      magnet menarik benda dari besi/baja
    </Txt>
    <Txt x={236} y={40} fill={C1} size={9.5}>
      kutub utara & selatan
    </Txt>
  </Frame>
);

export const electricFieldScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={58} cy={88} r={48} color={RED} opacity={0.32} />
    <Glow uid={uid} cx={262} cy={88} r={48} color={CYAN} opacity={0.3} />
    <circle cx="58" cy="88" r="22" fill={RED} />
    <Txt x={58} y={97} fill="#fff1f2" size={24} weight={700}>
      +
    </Txt>
    <circle cx="262" cy="88" r="22" fill={CYAN} />
    <Txt x={262} y={95} fill="#082f49" size={26} weight={700}>
      −
    </Txt>
    {[0, -26, 26, -52, 52].map((dy, i) => (
      <path
        key={dy}
        d={`M ${82 + (i === 0 ? 0 : 4)} ${88 + dy * 0.5} Q 160 ${88 + dy * 1.6} ${238 - (i === 0 ? 0 : 4)} ${88 + dy * 0.5}`}
        fill="none"
        stroke={GOLD}
        strokeWidth="1.8"
        opacity={i > 2 ? 0.45 : 0.85}
      />
    ))}
    <Arrow x1={146} y1={88} x2={174} y2={88} color={GOLD} width={2.2} />
    <Arrow x1={112} y1={64} x2={138} y2={70} color={GOLD} width={2} />
    <Arrow x1={208} y1={106} x2={182} y2={100} color={GOLD} width={2} />
    <Pill x={110} y={140} w={100} label="E = F / q" color={GOLD} />
    <Txt x={160} y={172} fill={MUTE} size={9}>
      garis medan listrik keluar dari + dan masuk ke −
    </Txt>
  </Frame>
);

export const magneticFieldScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={96} r={84} color={C1} opacity={0.18} />
    <rect x="118" y="86" width="38" height="42" rx="6" fill={RED} fillOpacity="0.75" stroke="#fecdd3" strokeWidth="1.6" />
    <rect x="164" y="86" width="38" height="42" rx="6" fill={C1} fillOpacity="0.75" stroke="#dbeafe" strokeWidth="1.6" />
    <Txt x={137} y={113} fill="#fff1f2" size={13} weight={700}>
      U
    </Txt>
    <Txt x={183} y={113} fill="#082f49" size={13} weight={700}>
      S
    </Txt>
    {[1, 2, 3].map((k) => (
      <g key={k} fill="none" stroke={k === 2 ? GOLD : CYAN} strokeWidth={k === 2 ? 2 : 1.5} opacity={k === 2 ? 0.85 : 0.55}>
        <path d={`M ${156 - k * 10} 86 C ${156 - k * 26} ${60 - k * 18}, ${164 + k * 26} ${60 - k * 18}, ${164 + k * 10} 86`} />
        <path d={`M ${156 - k * 10} 128 C ${156 - k * 26} ${156 + k * 16}, ${164 + k * 26} ${156 + k * 16}, ${164 + k * 10} 128`} />
      </g>
    ))}
    <polygon points="160,22 154,32 166,32" fill={GOLD} />
    <polygon points="160,170 154,160 166,160" fill={GOLD} />
    <circle cx="258" cy="60" r="17" fill="#0b1d44" stroke={C1} strokeWidth="1.8" />
    <polygon points="258,46 254,62 262,62" fill={RED} />
    <polygon points="258,74 254,58 262,58" fill={C1} />
    <Txt x={258} y={92} fill={MUTE} size={8}>
      kompas
    </Txt>
    <Pill x={24} y={142} w={94} label="medan magnet" color={CYAN} h={20} size={9} />
    <Txt x={238} y={156} fill={MUTE} size={8.5} anchor="middle">
      garis gaya U → S
    </Txt>
  </Frame>
);

export const chargeScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={104} cy={84} r={56} color={RED} opacity={0.3} />
    <Glow uid={uid} cx={216} cy={84} r={56} color={CYAN} opacity={0.28} />
    <circle cx="92" cy="84" r="28" fill={RED} />
    <Txt x={92} y={95} fill="#fff1f2" size={30} weight={700}>
      +
    </Txt>
    <circle cx="228" cy="84" r="28" fill={CYAN} />
    <Txt x={228} y={93} fill="#082f49" size={32} weight={700}>
      −
    </Txt>
    <Arrow x1={128} y1={84} x2={184} y2={84} color={GOLD} width={3} />
    <Arrow x1={192} y1={84} x2={136} y2={84} color={GOLD} width={3} />
    <Txt x={160} y={68} fill={GOLD} size={10}>
      tarik-menarik
    </Txt>
    <Txt x={160} y={108} fill={GOLD} size={10}>
      tolak-menolak jika sejenis
    </Txt>
    <Pill x={98} y={140} w={124} label="muatan listrik (coulomb)" color={C1} h={20} size={9} />
    <Txt x={160} y={172} fill={MUTE} size={9}>
      proton bermuatan +, elektron bermuatan −
    </Txt>
  </Frame>
);

export const parallelScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={140} cy={90} r={84} color={GOLD} opacity={0.16} />
    <line x1="48" y1="44" x2="280" y2="44" stroke={cable()} strokeWidth="2.8" />
    <line x1="48" y1="136" x2="280" y2="136" stroke={cable()} strokeWidth="2.8" />
    <line x1="280" y1="44" x2="280" y2="136" stroke={cable()} strokeWidth="2.8" />
    <line x1="48" y1="44" x2="48" y2="76" stroke={cable()} strokeWidth="2.8" />
    <line x1="48" y1="104" x2="48" y2="136" stroke={cable()} strokeWidth="2.8" />
    <line x1="34" y1="76" x2="62" y2="76" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
    <line x1="40" y1="92" x2="56" y2="92" stroke={C1} strokeWidth="5" strokeLinecap="round" />
    <line x1="34" y1="104" x2="62" y2="104" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
    <Lamp uid={`${uid}-l1`} x={190} y={44} r={18} />
    <line x1="128" y1="44" x2="128" y2="70" stroke={cable()} strokeWidth="2.8" />
    <line x1="128" y1="108" x2="128" y2="136" stroke={cable()} strokeWidth="2.8" />
    <Lamp uid={`${uid}-l2`} x={128} y={90} r={18} />
    <circle cx="128" cy="44" r="4" fill={GOLD} />
    <circle cx="128" cy="136" r="4" fill={GOLD} />
    <Txt x={94} y={36} fill={GOLD} size={8.5}>
      cabang 1
    </Txt>
    <Txt x={94} y={158} fill={GOLD} size={8.5}>
      cabang 2
    </Txt>
    <Pill x={196} y={112} w={112} label="tegangan tiap cabang sama" color={CYAN} h={20} size={8.5} />
    <Txt x={230} y={94} fill={MUTE} size={8.5}>
      satu lampu mati,
    </Txt>
    <Txt x={230} y={106} fill={MUTE} size={8.5}>
      lainnya tetap menyala
    </Txt>
  </Frame>
);

export const seriesScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={92} r={84} color={GOLD} opacity={0.16} />
    <rect x="48" y="44" width="232" height="92" rx="18" fill="none" stroke={cable()} strokeWidth="2.8" />
    <line x1="34" y1="76" x2="62" y2="76" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
    <line x1="40" y1="92" x2="56" y2="92" stroke={C1} strokeWidth="5" strokeLinecap="round" />
    <line x1="34" y1="104" x2="62" y2="104" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
    <line x1="48" y1="104" x2="48" y2="120" stroke={cable()} strokeWidth="2.8" />
    <line x1="48" y1="78" x2="48" y2="44" stroke={cable()} strokeWidth="2.8" />
    <Lamp uid={`${uid}-l1`} x={120} y={44} r={18} />
    <Lamp uid={`${uid}-l2`} x={210} y={44} r={18} />
    {[76, 94, 112, 148, 166, 184, 228, 248].map((x) => (
      <circle key={x} cx={x} cy="136" r="3.4" fill={GOLD} opacity="0.85" />
    ))}
    <Arrow x1={110} y1={100} x2={180} y2={100} color={GOLD} width={2} />
    <Txt x={146} y={92} fill={GOLD} size={9.5}>
      arus sama di setiap lampu
    </Txt>
    <Pill x={98} y={116} w={126} label="satu jalur · satu putus semua mati" color={CYAN} h={20} size={7.6} />
    <Txt x={160} y={162} fill={MUTE} size={9}>
      baterai disusun seri → tegangan total bertambah
    </Txt>
  </Frame>
);

export const voltageScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={84} color={GOLD} opacity={0.18} />
    <rect x="36" y="66" width="88" height="46" rx="12" fill="#0b1d44" stroke={GOLD} strokeOpacity="0.6" strokeWidth="2" />
    <rect x="34" y="58" width="20" height="8" rx="3" fill={C1} />
    <line x1="58" y1="66" x2="58" y2="112" stroke="#0b1d44" strokeWidth="2" />
    <Txt x={84} y={92} fill={GOLD} size={17} weight={700}>
      1,5 V
    </Txt>
    <Txt x={84} y={106} fill={MUTE} size={8}>
      baterai AA
    </Txt>
    <line x1="124" y1="76" x2="166" y2="76" stroke={cable()} strokeWidth="2.6" />
    <line x1="214" y1="76" x2="262" y2="76" stroke={cable()} strokeWidth="2.6" />
    <line x1="124" y1="102" x2="262" y2="102" stroke={cable()} strokeWidth="2.6" />
    <line x1="262" y1="76" x2="262" y2="102" stroke={cable()} strokeWidth="2.6" />
    <Lamp uid={`${uid}-lamp`} x={190} y={76} r={18} />
    <circle cx="190" cy="132" r="21" fill="#0b1d44" stroke={CYAN} strokeWidth="2.2" />
    <Txt x={190} y={138} fill={CYAN} size={16} weight={700}>
      V
    </Txt>
    <line x1="166" y1="102" x2="170" y2="132" stroke={CYAN} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
    <line x1="214" y1="102" x2="210" y2="132" stroke={CYAN} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
    <Txt x={234} y={128} fill={CYAN} size={9} anchor="start">
      voltmeter
    </Txt>
    <Txt x={234} y={140} fill={MUTE} size={8} anchor="start">
      dipasang paralel
    </Txt>
    <Txt x={160} y={38} fill={MUTE} size={9.5}>
      beda potensial = energi per satuan muatan
    </Txt>
  </Frame>
);

export const listrikScenes: Record<string, SceneFn> = {
  current: currentScene,
  "power-electric": powerElectricScene,
  electromagnet: electromagnetScene,
  lorentz: lorentzScene,
  resistor: resistorScene,
  kirchhoff: kirchhoffScene,
  "ohms-law": ohmsLawScene,
  induction: inductionScene,
  capacitor: capacitorScene,
  static: staticScene,
  magnet: magnetScene,
  "electric-field": electricFieldScene,
  "magnetic-field": magneticFieldScene,
  charge: chargeScene,
  parallel: parallelScene,
  series: seriesScene,
  voltage: voltageScene,
};
