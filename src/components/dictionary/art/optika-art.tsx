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

const P = PALETTES.optika;
const C1 = "#fde68a";
const C2 = "#fdba74";
const WARM = "#fbbf24";
const CYAN = "#7dd3fc";
const MUTE = "#d6c7a1";
const ROSE = "#fb7185";

function Frame({ uid, children }: { uid: string; children: ReactNode }) {
  return (
    <>
      <Backdrop uid={uid} {...P} />
      {children}
    </>
  );
}

const RAINBOW = ["#fb7185", "#fb923c", "#facc15", "#4ade80", "#38bdf8", "#818cf8", "#c084fc"];

export const eyeLensScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={196} cy={90} r={76} color={C1} opacity={0.2} />
    <path d="M136 90 Q158 46 204 56 Q244 68 244 90 Q244 112 204 124 Q158 134 136 90 Z" fill="#fef3c7" fillOpacity="0.12" stroke={C1} strokeWidth="2" />
    <path d="M196 56 Q212 90 196 124" fill="none" stroke={ROSE} strokeWidth="7" strokeLinecap="round" opacity="0.85" />
    <ellipse cx="152" cy="90" rx="10" ry="24" fill={CYAN} fillOpacity="0.35" stroke={CYAN} strokeWidth="2" />
    <line x1="34" y1="78" x2="198" y2="78" stroke={C1} strokeWidth="1.8" opacity="0.85" />
    <line x1="34" y1="102" x2="198" y2="102" stroke={C1} strokeWidth="1.8" opacity="0.85" />
    <line x1="34" y1="78" x2="188" y2="88" stroke={WARM} strokeWidth="1.6" strokeDasharray="4 4" opacity="0.8" />
    <line x1="34" y1="102" x2="188" y2="92" stroke={WARM} strokeWidth="1.6" strokeDasharray="4 4" opacity="0.8" />
    <circle cx="188" cy="90" r="4" fill={WARM} />
    <Txt x={90} y={62} fill={C1} size={9}>
      lensa koreksi
    </Txt>
    <Txt x={222} y={150} fill={ROSE} size={9}>
      retina
    </Txt>
    <line x1="214" y1="144" x2="202" y2="124" stroke={ROSE} strokeWidth="1" strokeDasharray="2 3" />
    <Pill x={34} y={140} w={132} label="miopi → lensa cekung" color={CYAN} size={9} />
    <Txt x={94} y={170} fill={MUTE} size={8.5}>
      bayangan jatuh tepat di retina
    </Txt>
  </Frame>
);

export const concaveMirrorScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={196} cy={90} r={64} color={C1} opacity={0.22} />
    <line x1="36" y1="90" x2="288" y2="90" stroke={MUTE} strokeWidth="1.1" strokeDasharray="5 5" opacity="0.6" />
    <path d="M232 34 Q172 90 232 146" fill="none" stroke={C1} strokeWidth="5" strokeLinecap="round" />
    {[44, 66, 90, 114, 136].map((y) => (
      <line key={y} x1="240" y1={y} x2="252" y2={y - 8} stroke={C2} strokeWidth="1.3" opacity="0.45" />
    ))}
    {[62, 90, 118].map((y) => (
      <g key={y}>
        <line x1="42" y1={y} x2="199" y2={y} stroke={WARM} strokeWidth="1.8" opacity="0.85" />
        <line x1="199" y1={y} x2="150" y2="90" stroke={WARM} strokeWidth="1.8" opacity="0.85" />
        <polygon points={`${y === 62 ? "194,63 188,62 190,68" : y === 118 ? "194,117 188,118 190,112" : "194,90 188,87 188,93"}`} fill={WARM} />
      </g>
    ))}
    <circle cx="150" cy="90" r="5" fill={WARM} />
    <Txt x={150} y={112} fill={WARM} size={10} weight={700}>
      F
    </Txt>
    <Txt x={264} y={150} fill={C1} size={9.5}>
      cermin cekung
    </Txt>
    <Txt x={64} y={54} fill={MUTE} size={9}>
      sinar sejajar
    </Txt>
    <Pill x={52} y={144} w={74} label="konvergen" color={C1} h={20} size={9} />
  </Frame>
);

export const convexMirrorScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={168} cy={90} r={64} color={C1} opacity={0.18} />
    <line x1="36" y1="90" x2="288" y2="90" stroke={MUTE} strokeWidth="1.1" strokeDasharray="5 5" opacity="0.6" />
    <path d="M160 34 Q214 90 160 146" fill="none" stroke={C1} strokeWidth="5" strokeLinecap="round" />
    {[46, 68, 90, 112, 134].map((y) => (
      <line key={y} x1="150" y1={y} x2="138" y2={y - 8} stroke={C2} strokeWidth="1.3" opacity="0.45" />
    ))}
    {[58, 90, 122].map((y) => (
      <g key={y}>
        <line x1="44" y1={y} x2="188" y2={y} stroke={WARM} strokeWidth="1.8" opacity="0.85" />
        <line x1="188" y1={y} x2="86" y2={y === 58 ? 44 : y === 122 ? 136 : 97} stroke={WARM} strokeWidth="1.8" opacity="0.8" />
        <line x1="188" y1={y} x2="238" y2="90" stroke={CYAN} strokeWidth="1.3" strokeDasharray="4 4" opacity="0.8" />
      </g>
    ))}
    <circle cx="238" cy="90" r="4" fill={CYAN} />
    <Txt x={246} y={108} fill={CYAN} size={9}>
      F maya
    </Txt>
    <Txt x={262} y={160} fill={C1} size={9.5}>
      cermin cembung
    </Txt>
    <Pill x={44} y={34} w={74} label="divergen" color={C1} h={20} size={9} />
    <Txt x={92} y={160} fill={MUTE} size={8.5}>
      bayangan diperkecil
    </Txt>
  </Frame>
);

export const flatMirrorScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={82} color={C1} opacity={0.16} />
    <line x1="160" y1="30" x2="160" y2="150" stroke={C1} strokeWidth="3.4" />
    {Array.from({ length: 9 }).map((_, i) => (
      <line key={i} x1={164 + i * 9} y1={38 + i * 12} x2={172 + i * 9} y2={32 + i * 12} stroke={C2} strokeWidth="1.3" opacity="0.45" />
    ))}
    <rect x="88" y="70" width="26" height="52" rx="7" fill={WARM} />
    <circle cx="101" cy="62" r="9" fill={WARM} />
    <rect x="206" y="70" width="26" height="52" rx="7" fill="none" stroke={CYAN} strokeWidth="2" strokeDasharray="5 4" />
    <circle cx="219" cy="62" r="9" fill="none" stroke={CYAN} strokeWidth="2" strokeDasharray="5 4" />
    <DoubleArrow x1={88} y1={140} x2={160} y2={140} color={MUTE} width={1.6} />
    <DoubleArrow x1={160} y1={140} x2={232} y2={140} color={MUTE} width={1.6} />
    <Txt x={101} y={158} fill={WARM} size={9.5}>
      benda
    </Txt>
    <Txt x={219} y={158} fill={CYAN} size={9.5}>
      bayangan maya
    </Txt>
    <Txt x={124} y={134} fill={MUTE} size={8.5}>
      s
    </Txt>
    <Txt x={196} y={134} fill={MUTE} size={8.5}>
      s
    </Txt>
  </Frame>
);

export const prismScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={150} cy={90} r={78} color={C1} opacity={0.22} />
    <polygon points="140,38 96,128 184,128" fill="#fef3c7" fillOpacity="0.1" stroke={C1} strokeWidth="2.4" strokeLinejoin="round" />
    <line x1="24" y1="84" x2="126" y2="84" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    <Txt x={60} y={72} fill="#fff7e6" size={9}>
      cahaya putih
    </Txt>
    <line x1="132" y1="84" x2="164" y2="104" stroke="#ffffff" strokeWidth="2.4" />
    {RAINBOW.map((color, i) => {
      const endY = 64 + i * 9.5;
      return (
        <g key={color}>
          <line x1="164" y1="104" x2="300" y2={endY} stroke={color} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    })}
    <Txt x={240} y={62} fill={ROSE} size={9} anchor="start">
      merah
    </Txt>
    <Txt x={240} y={140} fill="#c084fc" size={9} anchor="start">
      ungu
    </Txt>
    <Txt x={58} y={158} fill={MUTE} size={9}>
      dispersi cahaya oleh prisma
    </Txt>
  </Frame>
);

export const focusScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={238} cy={106} r={46} color={WARM} opacity={0.36} />
    <circle cx="52" cy="42" r="17" fill={WARM} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <line key={i} x1={52 + Math.cos(a) * 22} y1={42 + Math.sin(a) * 22} x2={52 + Math.cos(a) * 28} y2={42 + Math.sin(a) * 28} stroke={WARM} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      );
    })}
    <ellipse cx="142" cy="92" rx="13" ry="42" fill={CYAN} fillOpacity="0.28" stroke={CYAN} strokeWidth="2.2" />
    <line x1="66" y1="66" x2="130" y2="70" stroke={C1} strokeWidth="1.6" opacity="0.8" />
    <line x1="66" y1="42" x2="132" y2="88" stroke={C1} strokeWidth="1.6" opacity="0.8" />
    <line x1="130" y1="70" x2="238" y2="106" stroke={WARM} strokeWidth="1.8" />
    <line x1="132" y1="88" x2="238" y2="106" stroke={WARM} strokeWidth="1.8" />
    <line x1="154" y1="102" x2="238" y2="106" stroke={WARM} strokeWidth="1.8" />
    <circle cx="238" cy="106" r="7" fill="#fff7ed" />
    <circle cx="238" cy="106" r="12" fill="none" stroke={WARM} strokeWidth="1.6" opacity="0.6" />
    <Txt x={252} y={126} fill={WARM} size={10} weight={700}>
      titik fokus
    </Txt>
    <Txt x={252} y={140} fill={MUTE} size={8.5}>
      cahaya terkumpul
    </Txt>
    <DoubleArrow x1={155} y1={150} x2={238} y2={150} color={CYAN} width={1.6} />
    <Txt x={194} y={166} fill={CYAN} size={9}>
      jarak fokus
    </Txt>
  </Frame>
);

export const refractionScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <rect x="20" y="94" width="280" height="66" rx="8" fill={CYAN} fillOpacity="0.14" />
    <line x1="20" y1="94" x2="300" y2="94" stroke={CYAN} strokeWidth="2.2" opacity="0.8" />
    <Txt x={44} y={84} fill={MUTE} size={9.5} anchor="start">
      udara
    </Txt>
    <Txt x={44} y={114} fill={CYAN} size={9.5} anchor="start">
      air
    </Txt>
    <line x1="160" y1="36" x2="160" y2="158" stroke={MUTE} strokeWidth="1.2" strokeDasharray="5 5" opacity="0.6" />
    <line x1="64" y1="40" x2="160" y2="94" stroke={WARM} strokeWidth="2.6" />
    <line x1="160" y1="94" x2="202" y2="156" stroke={C1} strokeWidth="2.6" />
    <path d="M160 70 A 24 24 0 0 0 143 84" fill="none" stroke={WARM} strokeWidth="1.6" />
    <path d="M160 114 A 24 24 0 0 1 172 113" fill="none" stroke={C1} strokeWidth="1.6" />
    <Txt x={134} y={74} fill={WARM} size={10}>
      θ₁
    </Txt>
    <Txt x={176} y={112} fill={C1} size={10}>
      θ₂
    </Txt>
    <circle cx="160" cy="94" r="4" fill="#ffffff" />
    <Pill x={210} y={52} w={86} label="n₁ sin θ₁ = n₂ sin θ₂" color={WARM} h={20} size={7.6} />
  </Frame>
);

export const concaveLensScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={76} color={CYAN} opacity={0.16} />
    <line x1="40" y1="90" x2="288" y2="90" stroke={MUTE} strokeWidth="1.1" strokeDasharray="5 5" opacity="0.5" />
    <path d="M150 48 Q164 90 150 132 Q186 90 150 48 Z" fill={CYAN} fillOpacity="0.25" stroke={CYAN} strokeWidth="2.2" />
    {[64, 90, 116].map((y, i) => (
      <g key={y}>
        <line x1="40" y1={y} x2="160" y2={y} stroke={WARM} strokeWidth="1.8" opacity="0.85" />
        <line x1="160" y1={y} x2="290" y2={y + (i === 0 ? -28 : i === 2 ? 28 : 0)} stroke={WARM} strokeWidth="1.8" opacity="0.85" />
        <line x1="160" y1={y} x2="96" y2={90} stroke={C1} strokeWidth="1.3" strokeDasharray="4 4" opacity="0.75" />
      </g>
    ))}
    <circle cx="96" cy="90" r="4.5" fill={C1} />
    <Txt x={96} y={110} fill={C1} size={10} weight={700}>
      F
    </Txt>
    <Txt x={212} y={44} fill={CYAN} size={10}>
      sinar menyebar
    </Txt>
    <Pill x={58} y={146} w={110} label="lensa cekung · divergen" color={CYAN} h={20} size={8.5} />
  </Frame>
);

export const convexLensScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={76} color={WARM} opacity={0.2} />
    <line x1="40" y1="90" x2="288" y2="90" stroke={MUTE} strokeWidth="1.1" strokeDasharray="5 5" opacity="0.5" />
    <path d="M160 44 Q132 90 160 136 Q192 90 160 44 Z" fill={CYAN} fillOpacity="0.25" stroke={CYAN} strokeWidth="2.2" />
    {[62, 90, 118].map((y) => (
      <g key={y}>
        <line x1="40" y1={y} x2="152" y2={y} stroke={WARM} strokeWidth="1.8" opacity="0.85" />
        <line x1="152" y1={y} x2="232" y2="90" stroke={WARM} strokeWidth="1.8" opacity="0.9" />
      </g>
    ))}
    <circle cx="232" cy="90" r="5" fill={WARM} />
    <Txt x={232} y={110} fill={WARM} size={10} weight={700}>
      F
    </Txt>
    <Txt x={76} y={52} fill={MUTE} size={9}>
      sinar sejajar
    </Txt>
    <Txt x={206} y={54} fill={C1} size={9.5}>
      mengumpul
    </Txt>
    <Pill x={60} y={146} w={118} label="lensa cembung · konvergen" color={C1} h={20} size={8.5} />
  </Frame>
);

export const magnifierScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={170} cy={78} r={62} color={WARM} opacity={0.26} />
    <line x1="212" y1="118" x2="264" y2="158" stroke={C2} strokeWidth="9" strokeLinecap="round" />
    <circle cx="170" cy="78" r="46" fill="#fef3c7" fillOpacity="0.12" stroke={C1} strokeWidth="5" />
    <circle cx="170" cy="78" r="36" fill="none" stroke={C1} strokeWidth="1.2" opacity="0.4" />
    <g stroke={WARM} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M150 64 q14 -14 26 0 q8 10 -4 14 q-12 4 -4 14" />
    </g>
    <circle cx="170" cy="104" r="3" fill={WARM} />
    <path d="M60 112 q14 -18 28 0 q10 16 -4 24 h-18 q-12 -8 -6 -24 z" fill={CYAN} fillOpacity="0.3" stroke={CYAN} strokeWidth="1.8" />
    <line x1="70" y1="104" x2="62" y2="92" stroke={CYAN} strokeWidth="1.6" />
    <line x1="80" y1="102" x2="86" y2="88" stroke={CYAN} strokeWidth="1.6" />
    <Txt x={74} y={154} fill={CYAN} size={9}>
      objek kecil
    </Txt>
    <Pill x={28} y={40} w={66} label="lup" color={C1} />
    <Txt x={262} y={44} fill={C1} size={9}>
      bayangan
    </Txt>
    <Txt x={262} y={56} fill={MUTE} size={8.5}>
      maya & diperbesar
    </Txt>
  </Frame>
);

export const eyeScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={86} r={86} color={C1} opacity={0.18} />
    <path d="M30 88 Q160 4 290 88 Q160 172 30 88 Z" fill="#fef3c7" fillOpacity="0.1" stroke={C1} strokeWidth="2.6" />
    <circle cx="160" cy="88" r="38" fill={CYAN} fillOpacity="0.75" />
    <circle cx="160" cy="88" r="24" fill="#0b2540" />
    <circle cx="160" cy="88" r="15" fill="#020617" />
    <circle cx="151" cy="78" r="7" fill="#ffffff" opacity="0.85" />
    <circle cx="170" cy="98" r="3.5" fill="#ffffff" opacity="0.5" />
    <Txt x={74} y={44} fill={MUTE} size={9}>
      kornea
    </Txt>
    <line x1="82" y1="50" x2="106" y2="70" stroke={MUTE} strokeWidth="1" strokeDasharray="2 3" />
    <Txt x={264} y={44} fill={C1} size={9}>
      retina
    </Txt>
    <line x1="256" y1="50" x2="230" y2="66" stroke={C1} strokeWidth="1" strokeDasharray="2 3" />
    <Txt x={160} y={152} fill={CYAN} size={10}>
      lensa mata memfokuskan cahaya ke retina
    </Txt>
    <Txt x={160} y={168} fill={MUTE} size={8.5}>
      pupil membesar saat gelap · akomodasi lensa
    </Txt>
  </Frame>
);

export const lightReflectionScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={196} cy={100} r={66} color={WARM} opacity={0.2} />
    <line x1="30" y1="118" x2="290" y2="118" stroke={C1} strokeWidth="3.4" />
    {Array.from({ length: 14 }).map((_, i) => (
      <line key={i} x1={38 + i * 18} y1={124} x2={30 + i * 18} y2={132} stroke={C2} strokeWidth="1.5" opacity="0.45" />
    ))}
    <line x1="170" y1="30" x2="170" y2="118" stroke={MUTE} strokeWidth="1.2" strokeDasharray="5 5" opacity="0.7" />
    <Arrow x1={78} y1={44} x2={168} y2={116} color={WARM} width={2.8} />
    <Arrow x1={168} y1={116} x2={270} y2={40} color={CYAN} width={2.8} />
    <path d="M170 90 A 28 28 0 0 0 150 96" fill="none" stroke={WARM} strokeWidth="1.6" />
    <path d="M170 90 A 28 28 0 0 1 190 96" fill="none" stroke={CYAN} strokeWidth="1.6" />
    <Txt x={134} y={94} fill={WARM} size={10}>
      θ datang
    </Txt>
    <Txt x={212} y={94} fill={CYAN} size={10}>
      θ pantul
    </Txt>
    <Txt x={170} y={154} fill={MUTE} size={9.5}>
      sudut datang = sudut pantul
    </Txt>
    <Txt x={170} y={168} fill={C1} size={9}>
      permukaan rata → pemantulan teratur
    </Txt>
  </Frame>
);

export const spectrumScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={92} color={WARM} opacity={0.16} />
    <rect x="28" y="58" width="264" height="52" rx="10" fill="#1c1204" stroke={C1} strokeOpacity="0.3" />
    {RAINBOW.map((color, i) => (
      <rect key={color} x={34 + i * 36.6} y="62" width="34.6" height="44" rx="4" fill={color} opacity="0.92" />
    ))}
    <Txt x={51} y={132} fill={RAINBOW[0]} size={9.5}>
      merah
    </Txt>
    <Txt x={160} y={132} fill="#fde68a" size={9.5}>
      cahaya tampak
    </Txt>
    <Txt x={268} y={132} fill="#c084fc" size={9.5}>
      ungu
    </Txt>
    <Arrow x1={280} y1={44} x2={135} y2={44} color={C2} width={2} />
    <Txt x={208} y={36} fill={C2} size={9}>
      panjang gelombang makin pendek
    </Txt>
    <Txt x={56} y={160} fill={MUTE} size={9.5}>
      700 nm
    </Txt>
    <Txt x={264} y={160} fill={MUTE} size={9.5}>
      400 nm
    </Txt>
    <Txt x={160} y={160} fill={MUTE} size={9}>
      UV &lt;— | —&gt; inframerah di luar tampak
    </Txt>
  </Frame>
);

export const xenonScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={238} cy={92} r={86} color="#e0f2fe" opacity={0.34} />
    <Glow uid={uid} cx={92} cy={92} r={42} color={CYAN} opacity={0.5} />
    <rect x="44" y="70" width="104" height="44" rx="22" fill="#0b2a44" stroke={CYAN} strokeWidth="2.2" />
    <rect x="60" y="80" width="72" height="24" rx="12" fill={CYAN} fillOpacity="0.28" stroke={CYAN} strokeOpacity="0.5" />
    <circle cx="76" cy="92" r="5" fill={C1} />
    <circle cx="116" cy="92" r="5" fill={C1} />
    <path d="M82 92 q10 -8 20 0 q10 8 20 0" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    <polygon points="138,92 300,34 300,150" fill="#e0f2fe" opacity="0.18" />
    <line x1="140" y1="92" x2="296" y2="46" stroke="#e0f2fe" strokeWidth="1.8" opacity="0.7" />
    <line x1="140" y1="92" x2="300" y2="92" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
    <line x1="140" y1="92" x2="296" y2="138" stroke="#e0f2fe" strokeWidth="1.8" opacity="0.7" />
    <Txt x={238} y={72} fill="#f0f9ff" size={10} weight={700}>
      cahaya sangat terang
    </Txt>
    <Txt x={94} y={56} fill={CYAN} size={10} weight={700}>
      gas xenon
    </Txt>
    <Pill x={38} y={140} w={128} label="lampu kilat · proyektor" color={C1} h={20} size={9} />
  </Frame>
);

export const optikaScenes: Record<string, SceneFn> = {
  "eye-lens": eyeLensScene,
  "concave-mirror": concaveMirrorScene,
  "convex-mirror": convexMirrorScene,
  "flat-mirror": flatMirrorScene,
  prism: prismScene,
  focus: focusScene,
  refraction: refractionScene,
  "concave-lens": concaveLensScene,
  "convex-lens": convexLensScene,
  magnifier: magnifierScene,
  eye: eyeScene,
  "light-reflection": lightReflectionScene,
  spectrum: spectrumScene,
  xenon: xenonScene,
};
