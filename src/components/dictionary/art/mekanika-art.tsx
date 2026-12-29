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

const P = PALETTES.mekanika;
const C1 = "#6ee7b7";
const C2 = "#fcd34d";
const WARM = "#fbbf24";
const ROSE = "#fb7185";
const SKY = "#7dd3fc";
const MUTE = "#94a3b8";
const INK = "#052e22";

function Frame({ uid, children }: { uid: string; children: ReactNode }) {
  return (
    <>
      <Backdrop uid={uid} {...P} />
      {children}
    </>
  );
}

function Ground({ y = 138 }: { y?: number }) {
  return (
    <>
      <line x1="20" y1={y} x2="300" y2={y} stroke={C1} strokeOpacity="0.5" strokeWidth="2" />
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={30 + i * 20} y1={y + 1} x2={24 + i * 20} y2={y + 9} stroke={C1} strokeOpacity="0.25" strokeWidth="1.4" />
      ))}
    </>
  );
}

export const weightScaleScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={100} r={80} color={C1} opacity={0.2} />
    <rect x="120" y="28" width="80" height="8" rx="4" fill="#134e3a" />
    <path d="M160 36 v10 M146 46 h28 M146 46 l-6 14 h40 l-6 -14 M140 60 h40 M146 74 h28 M146 74 l-6 14 h40 l-6 -14 M140 88 h40" fill="none" stroke={C2} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
    <line x1="160" y1="88" x2="160" y2="104" stroke={C2} strokeWidth="2" />
    <rect x="116" y="104" width="88" height="44" rx="10" fill={C1} fillOpacity="0.22" stroke={C1} strokeWidth="2" />
    <Txt x={160} y={132} fill="#d1fae5" size={14} weight={700}>
      2 kg
    </Txt>
    <Arrow x1={160} y1={112} x2={160} y2={164} color={ROSE} width={2.4} />
    <Txt x={204} y={134} fill={ROSE} size={10} anchor="start">
      w = m × g
    </Txt>
    <Txt x={204} y={148} fill={MUTE} size={9} anchor="start">
      berat (newton)
    </Txt>
  </Frame>
);

export const powerScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={104} cy={84} r={68} color={WARM} opacity={0.34} />
    <Glow uid={uid} cx={216} cy={84} r={44} color={WARM} opacity={0.16} />
    <path d="M104 50 a24 24 0 0 0 -14 43 v14 a8 8 0 0 0 8 8 h12 a8 8 0 0 0 8 -8 v-14 a24 24 0 0 0 -14 -43 z" fill={WARM} fillOpacity="0.85" stroke="#fef3c7" strokeWidth="1.5" />
    <path d="M98 92 l8 0 l-5 10 l10 0 l-7 16" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return (
        <line key={deg} x1={104 + Math.cos(a) * 38} y1={78 + Math.sin(a) * 38} x2={104 + Math.cos(a) * 48} y2={78 + Math.sin(a) * 48} stroke={C2} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      );
    })}
    <path d="M216 52 a20 20 0 0 0 -12 36 v12 a7 7 0 0 0 7 7 h10 a7 7 0 0 0 7 -7 v-12 a20 20 0 0 0 -12 -36 z" fill={C1} fillOpacity="0.35" stroke={C1} strokeWidth="1.5" />
    <Txt x={104} y={146} fill={WARM} size={11} weight={700}>
      20 W
    </Txt>
    <Txt x={216} y={146} fill={C1} size={11} weight={700}>
      10 W
    </Txt>
    <Txt x={160} y={168} fill="#d1fae5" size={9.5}>
      P = W / t · makin cepat energi diubah, makin besar daya
    </Txt>
  </Frame>
);

export const energyFormsScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={86} r={90} color={C1} opacity={0.16} />
    <rect x="24" y="64" width="66" height="44" rx="10" fill="#0b4a3a" stroke={C1} strokeOpacity="0.5" />
    <path d="M34 84 q8 -16 14 0 t12 0 t10 0 v18 h-36 z" fill={SKY} fillOpacity="0.6" />
    <Txt x={57} y={60} fill={SKY} size={9}>
      air tinggi
    </Txt>
    <circle cx="160" cy="86" r="25" fill="#0b4a3a" stroke={C2} strokeWidth="2.4" />
    {[0, 60, 120, 180, 240, 300].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return (
        <line key={deg} x1={160 + Math.cos(a) * 7} y1={86 + Math.sin(a) * 7} x2={160 + Math.cos(a) * 24} y2={86 + Math.sin(a) * 24} stroke={C2} strokeWidth="3.2" strokeLinecap="round" />
      );
    })}
    <circle cx="160" cy="86" r="6" fill={C2} />
    <path d="M250 56 l-14 28 h12 l-8 30 l24 -36 h-13 l11 -22 z" fill={WARM} stroke="#fef3c7" strokeWidth="1.2" strokeLinejoin="round" />
    <Arrow x1={94} y1={86} x2={130} y2={86} color={C1} width={2.2} />
    <Arrow x1={190} y1={86} x2={226} y2={86} color={C1} width={2.2} />
    <Txt x={57} y={128} fill={C1} size={9.5}>
      potensial
    </Txt>
    <Txt x={160} y={128} fill={C2} size={9.5}>
      kinetik
    </Txt>
    <Txt x={250} y={128} fill={WARM} size={9.5}>
      listrik
    </Txt>
    <Pill x={82} y={146} w={156} label="energi hanya berubah bentuk" color={C1} size={9} />
  </Frame>
);

export const kineticScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={170} cy={92} r={74} color={C1} opacity={0.22} />
    <Ground y={132} />
    {[62, 86, 110, 134].map((len, i) => (
      <line key={len} x1={70 - len} y1={70 + i * 16} x2={70 - len + 44} y2={70 + i * 16} stroke={C1} strokeWidth="2" opacity={0.28 + i * 0.08} strokeLinecap="round" />
    ))}
    <circle cx="104" cy="98" r="26" fill={C1} />
    <circle cx="96" cy="88" r="7" fill="#ffffff" opacity="0.35" />
    <Arrow x1={144} y1={98} x2={228} y2={98} color={WARM} width={2.6} />
    <Txt x={186} y={86} fill={WARM} size={12} weight={700}>
      v
    </Txt>
    <Txt x={234} y={82} fill={C1} size={10} anchor="start">
      energi gerak
    </Txt>
    <Pill x={196} y={112} w={104} label="Ek = ½ × m × v²" color={C2} size={9} />
    <Txt x={160} y={162} fill="#d1fae5" size={9.5}>
      makin cepat benda bergerak, makin besar energi kinetiknya
    </Txt>
  </Frame>
);

export const potentialScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={130} cy={62} r={62} color={C2} opacity={0.24} />
    <line x1="48" y1="48" x2="176" y2="48" stroke={C1} strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
    <line x1="48" y1="48" x2="48" y2="140" stroke={C1} strokeOpacity="0.35" strokeWidth="2.4" />
    <rect x="70" y="26" width="34" height="22" rx="4" fill={C1} fillOpacity="0.35" stroke={C1} strokeWidth="1.8" />
    <rect x="112" y="28" width="22" height="20" rx="4" fill={WARM} fillOpacity="0.65" stroke={WARM} strokeWidth="1.6" />
    <Txt x={112} y={42} fill={INK} size={9} weight={700}>
      m
    </Txt>
    <Ground y={140} />
    <line x1="146" y1="48" x2="146" y2="140" stroke={WARM} strokeWidth="1.3" strokeDasharray="4 4" />
    <DoubleArrow x1={170} y1={48} x2={170} y2={138} color={WARM} />
    <Txt x={184} y={96} fill={WARM} size={11} weight={700} anchor="start">
      h
    </Txt>
    <Pill x={214} y={64} w={86} label="Ep = m g h" color={C2} />
    <Txt x={257} y={104} fill={C1} size={9.5}>
      energi potensial
    </Txt>
    <Txt x={66} y={164} fill={MUTE} size={9}>
      posisi lebih tinggi
    </Txt>
  </Frame>
);

export const forceBoxScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={92} r={76} color={C1} opacity={0.2} />
    <Ground y={136} />
    <rect x="120" y="76" width="82" height="60" rx="10" fill={C1} fillOpacity="0.25" stroke={C1} strokeWidth="2.2" />
    <Txt x={161} y={112} fill="#d1fae5" size={12} weight={700}>
      benda
    </Txt>
    <Arrow x1={38} y1={100} x2={112} y2={100} color={WARM} width={3} />
    <Txt x={70} y={86} fill={WARM} size={12} weight={700}>
      F dorong
    </Txt>
    <Arrow x1={286} y1={100} x2={210} y2={100} color={SKY} width={3} />
    <Txt x={250} y={86} fill={SKY} size={11} weight={700}>
      F tarik
    </Txt>
    <Pill x={100} y={148} w={120} label="gaya = dorongan / tarikan" color={C2} h={20} size={9} />
  </Frame>
);

export const frictionScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={96} r={76} color={WARM} opacity={0.16} />
    <line x1="24" y1="128" x2="296" y2="128" stroke={WARM} strokeOpacity="0.6" strokeWidth="2.4" />
    {Array.from({ length: 18 }).map((_, i) => (
      <path key={i} d={`M ${30 + i * 15} 130 l6 7 l6 -7`} fill="none" stroke={WARM} strokeOpacity="0.4" strokeWidth="1.6" />
    ))}
    <rect x="122" y="76" width="78" height="52" rx="10" fill={C1} fillOpacity="0.25" stroke={C1} strokeWidth="2.2" />
    <Txt x={161} y={108} fill="#d1fae5" size={12} weight={700}>
      balok
    </Txt>
    <Arrow x1={230} y1={100} x2={288} y2={100} color={C1} width={2.8} />
    <Txt x={258} y={86} fill={C1} size={10}>
      gerak
    </Txt>
    <Arrow x1={112} y1={104} x2={50} y2={104} color={ROSE} width={2.8} />
    <Txt x={80} y={90} fill={ROSE} size={10}>
      gesek
    </Txt>
    <Pill x={104} y={150} w={112} label="f = μ × N" color={WARM} />
    <Txt x={52} y={42} fill={MUTE} size={9}>
      permukaan kasar
    </Txt>
  </Frame>
);

export const gravityScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={120} cy={98} r={90} color={SKY} opacity={0.26} />
    <circle cx="118" cy="100" r="46" fill="#0e7490" />
    <path d="M78 84 q16 -10 30 2 q10 10 -4 16 q-18 2 -26 -18 z M112 110 q18 -6 34 8 q-6 22 -28 20 q-18 -10 -6 -28 z" fill={C1} opacity="0.55" />
    <circle cx="132" cy="70" r="10" fill={C1} opacity="0.4" />
    <circle cx="236" cy="64" r="15" fill={WARM} />
    <circle cx="231" cy="59" r="4" fill="#ffffff" opacity="0.4" />
    <Arrow x1={220} y1={76} x2={170} y2={96} color={WARM} width={2.6} dash="5 4" />
    <Txt x={196} y={56} fill={WARM} size={9}>
      tarik-menarik
    </Txt>
    <line x1="236" y1="79" x2="132" y2="142" stroke={MUTE} strokeWidth="1" strokeDasharray="3 4" opacity="0.5" />
    <Txt x={188} y={118} fill={C2} size={10}>
      r
    </Txt>
    <Pill x={172} y={140} w={128} label="F = G m₁ m₂ / r²" color={C1} size={9} />
  </Frame>
);

export const inertiaScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={96} r={72} color={C1} opacity={0.18} />
    <Ground y={140} />
    <rect x="118" y="78" width="68" height="62" rx="8" fill={C1} fillOpacity="0.14" stroke={C1} strokeOpacity="0.7" strokeWidth="2" />
    <rect x="112" y="66" width="80" height="8" rx="3" fill="#e2e8f0" />
    <rect x="104" y="58" width="96" height="8" rx="4" fill={WARM} opacity="0.9" />
    <circle cx="152" cy="46" r="11" fill={C2} stroke="#fef3c7" strokeWidth="1.6" />
    <Txt x={152} y={50} fill={INK} size={9} weight={700}>
      m
    </Txt>
    <Arrow x1={206} y1={62} x2={290} y2={62} color={WARM} width={2.6} />
    <Txt x={248} y={48} fill={WARM} size={9.5}>
      kertas ditarik cepat
    </Txt>
    <Txt x={152} y={158} fill={C1} size={9.5}>
      koin tetap di tempat · ΣF = 0
    </Txt>
    <line x1="152" y1="58" x2="152" y2="70" stroke={C2} strokeWidth="1.2" strokeDasharray="2 2" opacity="0.6" />
  </Frame>
);

export const fmaScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={152} cy={92} r={76} color={C1} opacity={0.2} />
    <Ground y={136} />
    <polygon points="88,80 214,80 200,114 100,114" fill={C1} fillOpacity="0.25" stroke={C1} strokeWidth="2.2" />
    <line x1="88" y1="80" x2="70" y2="62" stroke={C1} strokeWidth="2.6" strokeLinecap="round" />
    <line x1="70" y1="62" x2="108" y2="62" stroke={C1} strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="122" cy="124" r="11" fill="#0b3b2c" stroke={C2} strokeWidth="2.4" />
    <circle cx="182" cy="124" r="11" fill="#0b3b2c" stroke={C2} strokeWidth="2.4" />
    <Txt x={150} y={102} fill="#d1fae5" size={11} weight={700}>
      m
    </Txt>
    <Arrow x1={232} y1={88} x2={292} y2={88} color={WARM} width={2.8} />
    <Txt x={262} y={76} fill={WARM} size={12} weight={700}>
      F
    </Txt>
    <Arrow x1={222} y1={112} x2={268} y2={112} color={ROSE} width={2.2} />
    <Txt x={246} y={128} fill={ROSE} size={10}>
      a
    </Txt>
    <Pill x={106} y={148} w={108} label="ΣF = m × a" color={C2} />
  </Frame>
);

export const actionReactionScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={176} cy={72} r={70} color={WARM} opacity={0.3} />
    <g transform="rotate(28 176 80)">
      <path d="M176 26 q-18 22 -18 54 v24 h36 v-24 q0 -32 -18 -54 z" fill="#e2e8f0" />
      <circle cx="176" cy="62" r="7" fill={SKY} stroke="#0e7490" strokeWidth="2" />
      <path d="M158 96 l-16 22 h16 z M194 96 l16 22 h-16 z" fill={C2} />
      <path d="M166 108 q10 26 10 32 q0 -6 10 -32 z" fill={WARM} />
      <path d="M168 108 q8 14 8 22 q0 -8 8 -22 z" fill="#fef3c7" />
    </g>
    <Arrow x1={150} y1={116} x2={106} y2={142} color={ROSE} width={2.6} />
    <Txt x={92} y={160} fill={ROSE} size={10}>
      aksi: gas ke bawah
    </Txt>
    <Arrow x1={210} y1={100} x2={244} y2={60} color={C1} width={2.6} />
    <Txt x={254} y={48} fill={C1} size={10}>
      reaksi: roket naik
    </Txt>
    <Pill x={196} y={146} w={112} label="F aksi = − F reaksi" color={C2} size={9} />
  </Frame>
);

export const impulseScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={130} cy={92} r={64} color={WARM} opacity={0.22} />
    {[34, 56, 78].map((len, i) => (
      <line key={len} x1={38} y1={74 + i * 18} x2={38 + len} y2={74 + i * 18} stroke={WARM} strokeWidth="2" opacity={0.3 + i * 0.08} strokeLinecap="round" />
    ))}
    <circle cx="116" cy="92" r="20" fill={WARM} />
    <path d="M110 82 q8 10 0 20 M120 82 q8 10 0 20" fill="none" stroke={INK} strokeWidth="1.8" opacity="0.5" />
    <Arrow x1={142} y1={92} x2={188} y2={92} color={C1} width={2.6} />
    <path d="M212 62 q46 30 0 60 q-18 -30 0 -60 z" fill={C1} fillOpacity="0.3" stroke={C1} strokeWidth="2.2" />
    <Txt x={240} y={98} fill={C1} size={12} weight={700}>
      Δt
    </Txt>
    <Txt x={240} y={50} fill={C1} size={9}>
      waktu kontak
    </Txt>
    <Pill x={70} y={140} w={180} label="I = F × Δt = perubahan momentum" color={C2} size={8.5} />
    <Txt x={160} y={172} fill={MUTE} size={9}>
      waktu kontak lebih lama → gaya lebih kecil
    </Txt>
  </Frame>
);

export const velocityScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={96} r={88} color={C1} opacity={0.2} />
    <path d="M64 128 A 92 92 0 0 1 256 128" fill="none" stroke="#134e3a" strokeWidth="14" strokeLinecap="round" />
    <path d="M64 128 A 92 92 0 0 1 256 128" fill="none" stroke={C1} strokeWidth="2" strokeDasharray="2 20" opacity="0.7" />
    {Array.from({ length: 11 }).map((_, i) => {
      const a = Math.PI + (i / 10) * Math.PI;
      const r1 = 76;
      const r2 = 88;
      return (
        <line key={i} x1={160 + Math.cos(a) * r1} y1={128 + Math.sin(a) * r1} x2={160 + Math.cos(a) * r2} y2={128 + Math.sin(a) * r2} stroke={i % 5 === 0 ? WARM : "#a7f3d0"} strokeWidth={i % 5 === 0 ? 2.6 : 1.6} opacity="0.8" />
      );
    })}
    <line x1="160" y1="128" x2="210" y2="70" stroke={ROSE} strokeWidth="3.2" strokeLinecap="round" />
    <circle cx="160" cy="128" r="8" fill="#e2e8f0" />
    <Txt x={72} y={146} fill="#a7f3d0" size={10}>
      0
    </Txt>
    <Txt x={160} y={154} fill="#a7f3d0" size={10}>
      50
    </Txt>
    <Txt x={250} y={146} fill="#a7f3d0" size={10}>
      100
    </Txt>
    <Pill x={118} y={28} w={84} label="v (m/s)" color={C2} />
    <Txt x={160} y={172} fill={C1} size={9.5}>
      kelajuan / kecepatan
    </Txt>
  </Frame>
);

export const displacementScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={92} r={84} color={C1} opacity={0.16} />
    <path d="M62 72 Q108 26 160 76 T258 108" fill="none" stroke={C2} strokeWidth="2.4" strokeDasharray="5 5" strokeLinecap="round" />
    <Arrow x1={62} y1={72} x2={258} y2={108} color={WARM} width={3} />
    <circle cx="62" cy="72" r="8" fill={C1} />
    <circle cx="258" cy="108" r="8" fill={ROSE} />
    <Txt x={52} y={64} fill={C1} size={11} weight={700}>
      A
    </Txt>
    <Txt x={272} y={114} fill={ROSE} size={11} weight={700}>
      B
    </Txt>
    <Txt x={132} y={32} fill={C2} size={9.5}>
      jarak = panjang lintasan (skalar)
    </Txt>
    <Txt x={156} y={128} fill={WARM} size={9.5}>
      perpindahan = garis lurus A → B (vektor)
    </Txt>
    <Pill x={104} y={146} w={112} label="jarak ≥ perpindahan" color={C1} h={20} size={9} />
  </Frame>
);

export const massBalanceScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={80} color={C2} opacity={0.2} />
    <polygon points="160,92 140,142 180,142" fill="#134e3a" stroke={C1} strokeOpacity="0.6" strokeWidth="2" />
    <line x1="48" y1="72" x2="272" y2="72" stroke={C1} strokeWidth="4" strokeLinecap="round" />
    <circle cx="160" cy="72" r="6" fill={C2} />
    <line x1="64" y1="72" x2="64" y2="96" stroke={MUTE} strokeWidth="1.6" />
    <line x1="256" y1="72" x2="256" y2="96" stroke={MUTE} strokeWidth="1.6" />
    <path d="M34 96 h60 q-6 26 -30 26 q-24 0 -30 -26 z" fill={C1} fillOpacity="0.28" stroke={C1} strokeWidth="2" />
    <path d="M226 96 h60 q-6 26 -30 26 q-24 0 -30 -26 z" fill={WARM} fillOpacity="0.28" stroke={WARM} strokeWidth="2" />
    <rect x="50" y="76" width="28" height="18" rx="4" fill={C1} />
    <rect x="242" y="76" width="28" height="18" rx="4" fill={C2} />
    <Txt x={64} y={144} fill={C1} size={10} weight={700}>
      5 kg
    </Txt>
    <Txt x={256} y={144} fill={C2} size={10} weight={700}>
      5 kg
    </Txt>
    <Txt x={160} y={164} fill="#d1fae5" size={9.5}>
      massa tetap di Bumi maupun di Bulan
    </Txt>
  </Frame>
);

export const densityScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={92} r={76} color={SKY} opacity={0.16} />
    <path d="M116 38 h88 v92 q0 12 -12 12 h-64 q-12 0 -12 -12 z" fill="#0b3b2c" fillOpacity="0.4" stroke={C1} strokeOpacity="0.7" strokeWidth="2" />
    <rect x="120" y="58" width="80" height="26" fill={WARM} fillOpacity="0.45" />
    <rect x="120" y="84" width="80" height="44" fill={SKY} fillOpacity="0.4" />
    <rect x="120" y="128" width="80" height="12" rx="4" fill={C2} fillOpacity="0.35" />
    <ellipse cx="160" cy="58" rx="14" ry="8" fill={WARM} opacity="0.9" />
    <circle cx="152" cy="108" r="9" fill={MUTE} />
    <circle cx="168" cy="114" r="7" fill="#64748b" />
    <circle cx="158" cy="128" r="7" fill="#475569" />
    <Txt x={230} y={56} fill={WARM} size={9.5} anchor="start">
      minyak
    </Txt>
    <line x1="226" y1="53" x2="176" y2="58" stroke={WARM} strokeWidth="1.2" strokeDasharray="3 3" />
    <Txt x={230} y={98} fill={SKY} size={9.5} anchor="start">
      air
    </Txt>
    <line x1="226" y1="95" x2="204" y2="98" stroke={SKY} strokeWidth="1.2" strokeDasharray="3 3" />
    <Txt x={230} y={132} fill={C2} size={9.5} anchor="start">
      batu
    </Txt>
    <line x1="226" y1="129" x2="168" y2="128" stroke={C2} strokeWidth="1.2" strokeDasharray="3 3" />
    <Pill x={32} y={64} w={72} label="ρ = m / V" color={C1} size={9} />
    <Txt x={68} y={104} fill={MUTE} size={8.5}>
      mengapung
    </Txt>
    <Txt x={68} y={116} fill={MUTE} size={8.5}>
      jika ρ lebih kecil
    </Txt>
  </Frame>
);

export const momentumScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={150} cy={92} r={76} color={C1} opacity={0.18} />
    <Ground y={134} />
    <rect x="74" y="66" width="108" height="48" rx="8" fill={C1} fillOpacity="0.24" stroke={C1} strokeWidth="2.2" />
    <rect x="152" y="74" width="22" height="20" rx="4" fill={SKY} fillOpacity="0.5" stroke={SKY} strokeOpacity="0.7" />
    <circle cx="100" cy="120" r="11" fill="#0b3b2c" stroke={C2} strokeWidth="2.4" />
    <circle cx="160" cy="120" r="11" fill="#0b3b2c" stroke={C2} strokeWidth="2.4" />
    <Txt x={106} y={96} fill="#d1fae5" size={10} weight={700}>
      m besar
    </Txt>
    <Arrow x1={190} y1={86} x2={246} y2={86} color={WARM} width={3} />
    <Txt x={218} y={74} fill={WARM} size={11} weight={700}>
      v
    </Txt>
    <circle cx="272" cy="116" r="12" fill={ROSE} />
    <Arrow x1={272} y1={92} x2={272} y2={64} color={ROSE} width={2} />
    <Txt x={46} y={42} fill={MUTE} size={9} anchor="start">
      makin berat dan cepat → momentum makin besar
    </Txt>
    <Pill x={112} y={148} w={96} label="p = m × v" color={C2} />
  </Frame>
);

export const accelerationScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={140} cy={90} r={82} color={C1} opacity={0.16} />
    <Arrow x1={50} y1={144} x2={250} y2={144} color={MUTE} width={1.5} />
    <Arrow x1={50} y1={144} x2={50} y2={34} color={MUTE} width={1.5} />
    <Txt x={38} y={40} fill="#d1fae5" size={10}>
      v
    </Txt>
    <Txt x={258} y={156} fill="#d1fae5" size={10}>
      t
    </Txt>
    <path d="M50 136 L226 52 L226 144 L50 144 Z" fill={C1} fillOpacity="0.14" />
    <line x1="50" y1="136" x2="226" y2="52" stroke={C1} strokeWidth="3" strokeLinecap="round" />
    <circle cx="226" cy="52" r="5" fill={WARM} />
    <line x1="138" y1="96" x2="138" y2="144" stroke={WARM} strokeWidth="1.2" strokeDasharray="3 4" />
    <line x1="138" y1="96" x2="50" y2="96" stroke={WARM} strokeWidth="1.2" strokeDasharray="3 4" />
    <line x1="50" y1="118" x2="226" y2="118" stroke={MUTE} strokeWidth="1" strokeDasharray="3 4" opacity="0.6" />
    <Txt x={138} y={164} fill={WARM} size={9.5}>
      Δt
    </Txt>
    <Txt x={88} y={112} fill={WARM} size={9.5}>
      Δv
    </Txt>
    <Pill x={182} y={26} w={108} label="a = Δv / Δt" color={C2} size={9} />
    <Txt x={82} y={60} fill={C1} size={9.5}>
      kecepatan bertambah
    </Txt>
  </Frame>
);

export const workScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={170} cy={96} r={76} color={C1} opacity={0.18} />
    <Ground y={136} />
    <rect x="52" y="88" width="58" height="48" rx="8" fill="none" stroke={MUTE} strokeWidth="1.6" strokeDasharray="4 4" opacity="0.6" />
    <Txt x={81} y={118} fill={MUTE} size={9} opacity={0.8}>
      awal
    </Txt>
    <rect x="164" y="88" width="58" height="48" rx="8" fill={C1} fillOpacity="0.25" stroke={C1} strokeWidth="2.2" />
    <Arrow x1={114} y1={112} x2={154} y2={112} color={WARM} width={2.8} />
    <Txt x={134} y={100} fill={WARM} size={11} weight={700}>
      F
    </Txt>
    <line x1="52" y1="152" x2="222" y2="152" stroke={C2} strokeWidth="1.2" strokeDasharray="3 4" opacity="0.6" />
    <DoubleArrow x1={52} y1={152} x2={222} y2={152} color={C2} />
    <Txt x={137} y={168} fill={C2} size={10}>
      perpindahan s
    </Txt>
    <Pill x={242} y={70} w={66} label="W = F × s" color={WARM} h={20} size={9} />
  </Frame>
);

export const vectorScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={96} r={82} color={C1} opacity={0.16} />
    <line x1="40" y1="140" x2="286" y2="140" stroke={MUTE} strokeWidth="1.2" opacity="0.5" />
    <line x1="96" y1="160" x2="96" y2="30" stroke={MUTE} strokeWidth="1.2" opacity="0.5" />
    <Txt x={288} y={152} fill={MUTE} size={9}>
      x
    </Txt>
    <Txt x={84} y={36} fill={MUTE} size={9}>
      y
    </Txt>
    <line x1="96" y1="140" x2="226" y2="140" stroke={C2} strokeWidth="1.8" strokeDasharray="5 4" />
    <line x1="226" y1="140" x2="226" y2="62" stroke={C2} strokeWidth="1.8" strokeDasharray="5 4" />
    <Arrow x1={96} y1={140} x2={226} y2={62} color={WARM} width={3.4} />
    <path d="M140 140 A 44 44 0 0 0 132 116" fill="none" stroke={ROSE} strokeWidth="1.8" />
    <Txt x={152} y={132} fill={ROSE} size={9.5}>
      θ
    </Txt>
    <Txt x={238} y={56} fill={WARM} size={12} weight={700} anchor="start">
      F
    </Txt>
    <Txt x={158} y={154} fill={C2} size={9}>
      Fx
    </Txt>
    <Txt x={236} y={106} fill={C2} size={9} anchor="start">
      Fy
    </Txt>
    <Pill x={40} y={28} w={130} label="vektor = nilai + arah" color={C1} h={20} size={9} />
  </Frame>
);

export const mekanikaScenes: Record<string, SceneFn> = {
  "weight-scale": weightScaleScene,
  power: powerScene,
  "energy-forms": energyFormsScene,
  kinetic: kineticScene,
  potential: potentialScene,
  "force-box": forceBoxScene,
  friction: frictionScene,
  gravity: gravityScene,
  inertia: inertiaScene,
  fma: fmaScene,
  "action-reaction": actionReactionScene,
  impulse: impulseScene,
  velocity: velocityScene,
  displacement: displacementScene,
  "mass-balance": massBalanceScene,
  density: densityScene,
  momentum: momentumScene,
  acceleration: accelerationScene,
  work: workScene,
  vector: vectorScene,
};
