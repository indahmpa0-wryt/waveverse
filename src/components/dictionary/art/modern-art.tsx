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

const P = PALETTES.modern;
const C1 = "#f0abfc";
const C2 = "#67e8f9";
const GOLD = "#fde047";
const ROSE = "#fb7185";
const MUTE = "#c4b5e0";
const INK = "#1b0a2e";

function Frame({ uid, children }: { uid: string; children: ReactNode }) {
  return (
    <>
      <Backdrop uid={uid} {...P} />
      {children}
    </>
  );
}

function Nucleus({
  cx,
  cy,
  protons,
  neutrons,
  scale = 1,
}: {
  cx: number;
  cy: number;
  protons: number;
  neutrons: number;
  scale?: number;
}) {
  const total = protons + neutrons;
  const cols = Math.ceil(Math.sqrt(total));
  const r = 6.2 * scale;
  return (
    <g>
      {Array.from({ length: total }).map((_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const ox = (col - (cols - 1) / 2) * r * 1.45;
        const oy = (row - (Math.ceil(total / cols) - 1) / 2) * r * 1.45;
        const isProton = i % 2 === 0 ? i / 2 < protons : false;
        const proton = i < protons * 2 ? i % 2 === 0 : isProton;
        const fill = proton ? ROSE : C2;
        return (
          <g key={i}>
            <circle cx={cx + ox} cy={cy + oy} r={r} fill={fill} stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1" />
            {scale >= 0.9 && (
              <text
                x={cx + ox}
                y={cy + oy + r * 0.38}
                fill={INK}
                fontSize={r * 0.95}
                fontWeight={800}
                textAnchor="middle"
                fontFamily="var(--font-sans), sans-serif"
              >
                {proton ? "+" : "0"}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

export const atomScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={82} color={C1} opacity={0.22} />
    {[0, 60, 120].map((deg) => (
      <ellipse key={deg} cx="160" cy="88" rx="88" ry="30" fill="none" stroke={C2} strokeWidth="1.8" opacity="0.65" transform={`rotate(${deg} 160 88)`} />
    ))}
    <Nucleus cx={160} cy={88} protons={3} neutrons={3} scale={0.95} />
    {[
      [72, 88],
      [208, 66],
      [232, 112],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r="8" fill={C2} opacity="0.25" />
        <circle cx={cx} cy={cy} r="4.6" fill={C2} />
      </g>
    ))}
    <Txt x={68} y={56} fill={C2} size={9.5}>
      elektron (−)
    </Txt>
    <line x1="96" y1="60" x2="146" y2="80" stroke={C2} strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
    <Txt x={160} y={154} fill={C1} size={9.5}>
      inti atom: proton (+) & neutron (0)
    </Txt>
    <Txt x={160} y={26} fill={MUTE} size={9}>
      atom = penyusun materi
    </Txt>
  </Frame>
);

export const dualismScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={88} cy={84} r={64} color={C2} opacity={0.2} />
    <Glow uid={uid} cx={232} cy={84} r={64} color={C1} opacity={0.22} />
    <rect x="20" y="44" width="128" height="88" rx="14" fill="#2a1240" stroke={C2} strokeOpacity="0.45" strokeWidth="1.6" />
    {[28, 44, 60, 76].map((r, i) => (
      <path key={r} d={`M ${56 + r * 0.2} ${86 - r} A ${r} ${r} 0 0 1 ${56 + r * 0.2} ${86 + r}`} fill="none" stroke={C2} strokeWidth="2" opacity={0.9 - i * 0.18} strokeLinecap="round" />
    ))}
    <circle cx="52" cy="86" r="10" fill={C2} opacity="0.35" />
    <rect x="100" y="58" width="6" height="56" rx="3" fill="#1b0a2e" stroke={C2} strokeOpacity="0.4" />
    <rect x="112" y="58" width="6" height="56" rx="3" fill="#1b0a2e" stroke={C2} strokeOpacity="0.4" />
    <path d="M62 86 q10 -14 20 0 q10 14 20 0" fill="none" stroke={C1} strokeWidth="2" opacity="0.8" />
    <Txt x={84} y={148} fill={C2} size={10} weight={700}>
      gelombang
    </Txt>
    <Txt x={84} y={161} fill={MUTE} size={8}>
      berinterferensi
    </Txt>
    <rect x="172" y="44" width="128" height="88" rx="14" fill="#2a1240" stroke={C1} strokeOpacity="0.45" strokeWidth="1.6" />
    {[
      [198, 70],
      [212, 86],
      [196, 100],
      [224, 68],
      [214, 108],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r="8" fill={GOLD} opacity="0.22" />
        <circle cx={cx} cy={cy} r="4" fill={GOLD} />
      </g>
    ))}
    <rect x="244" y="58" width="6" height="56" rx="3" fill="#1b0a2e" stroke={C1} strokeOpacity="0.4" />
    {[70, 84, 98].map((y, i) => (
      <circle key={y} cx="262" cy={y} r="3.4" fill={C1} opacity={0.85 - i * 0.2} />
    ))}
    <Txt x={236} y={148} fill={C1} size={10} weight={700}>
      partikel
    </Txt>
    <Txt x={236} y={161} fill={MUTE} size={8}>
      foton menumbuk layar
    </Txt>
    <Txt x={160} y={30} fill={GOLD} size={10} weight={700}>
      cahaya & materi: gelombang sekaligus partikel
    </Txt>
  </Frame>
);

export const photonScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={60} cy={60} r={56} color={GOLD} opacity={0.34} />
    <circle cx="54" cy="58" r="20" fill={GOLD} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <line key={i} x1={54 + Math.cos(a) * 26} y1={58 + Math.sin(a) * 26} x2={54 + Math.cos(a) * 33} y2={58 + Math.sin(a) * 33} stroke={GOLD} strokeWidth="2" strokeLinecap="round" opacity="0.8" />;
    })}
    <path d="M84 72 Q150 78 224 96" fill="none" stroke={GOLD} strokeWidth="1.8" strokeDasharray="6 5" opacity="0.7" />
    {[
      [104, 76],
      [134, 80],
      [164, 85],
      [194, 91],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r="11" fill={GOLD} opacity="0.2" />
        <path d={`M ${cx - 5} ${cy} q5 -10 10 0 q-5 10 -10 0 z`} fill={GOLD} />
      </g>
    ))}
    <Txt x={138} y={64} fill={GOLD} size={10}>
      paket energi foton
    </Txt>
    <path d="M214 66 h76 v58 h-76 l-14 -29 z" fill="#0e3a5c" stroke={C2} strokeWidth="2" />
    {[226, 246, 266].map((x) => (
      <line key={x} x1={x} y1="72" x2={x} y2="118" stroke={C2} strokeWidth="1.6" opacity="0.6" />
    ))}
    <line x1="214" y1="95" x2="290" y2="95" stroke={C2} strokeWidth="1.4" opacity="0.5" />
    <Txt x={256} y={138} fill={C2} size={9}>
      panel surya
    </Txt>
    <Pill x={100} y={144} w={120} label="E = h × f" color={C1} />
  </Frame>
);

export const nucleusScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={88} r={82} color={ROSE} opacity={0.24} />
    <Nucleus cx={160} cy={88} protons={6} neutrons={7} scale={1.35} />
    <Txt x={54} y={54} fill={ROSE} size={10} weight={700}>
      proton (+)
    </Txt>
    <line x1="88" y1="60" x2="128" y2="76" stroke={ROSE} strokeWidth="1.2" strokeDasharray="3 3" />
    <Txt x={266} y={54} fill={C2} size={10} weight={700}>
      neutron (0)
    </Txt>
    <line x1="238" y1="60" x2="196" y2="78" stroke={C2} strokeWidth="1.2" strokeDasharray="3 3" />
    <Txt x={160} y={152} fill={C1} size={10}>
      inti atom = proton + neutron
    </Txt>
    <Txt x={160} y={168} fill={MUTE} size={8.5}>
      memuat hampir seluruh massa atom
    </Txt>
  </Frame>
);

export const isotopeScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={80} r={88} color={C1} opacity={0.16} />
    {[
      { cx: 62, neutrons: 6, label: "C-12", detail: "6p · 6n" },
      { cx: 160, neutrons: 7, label: "C-13", detail: "6p · 7n" },
      { cx: 258, neutrons: 8, label: "C-14", detail: "6p · 8n" },
    ].map((item) => (
      <g key={item.label}>
        <rect x={item.cx - 42} y="42" width="84" height="66" rx="14" fill="#2a1240" stroke={C1} strokeOpacity="0.35" />
        {Array.from({ length: 6 }).map((_, i) => (
          <circle key={`p${i}`} cx={item.cx - 17.5 + (i % 3) * 17} cy={64 + Math.floor(i / 3) * 16} r="6" fill={ROSE} stroke="#ffffff" strokeOpacity="0.3" />
        ))}
        {Array.from({ length: item.neutrons }).map((_, i) => (
          <circle key={`n${i}`} cx={item.cx - 22 + (i % 4) * 14.5} cy={66 + Math.floor(i / 4) * 16 - (i % 2 === 0 ? 2 : 2)} r="5" fill={C2} opacity="0.9" stroke="#ffffff" strokeOpacity="0.25" />
        ))}
        <Txt x={item.cx} y={128} fill={C1} size={11} weight={700}>
          {item.label}
        </Txt>
        <Txt x={item.cx} y={142} fill={MUTE} size={8.5}>
          {item.detail}
        </Txt>
      </g>
    ))}
    <Txt x={160} y={164} fill={GOLD} size={9.5}>
      proton sama, jumlah neutron berbeda → isotop
    </Txt>
  </Frame>
);

export const quantumScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={82} color={C1} opacity={0.18} />
    {[0, 1, 2, 3].map((i) => {
      const y = 136 - i * 26 - i * 4;
      const x1 = 42 + (3 - i) * 8;
      const x2 = 268 - (3 - i) * 8;
      return (
        <g key={i}>
          <line x1={x1} y1={y} x2={x2} y2={y} stroke={i === 3 ? GOLD : C2} strokeWidth={i === 3 ? 2.6 : 2} strokeLinecap="round" opacity={0.85 - i * 0.06} />
          <Txt x={x1 - 10} y={y + 3} fill={MUTE} size={8}>
            {`n${i + 1}`}
          </Txt>
        </g>
      );
    })}
    <circle cx="112" cy="110" r="7" fill={C2} />
    <Txt x={112} y={114} fill={INK} size={9} weight={700}>
      e
    </Txt>
    <circle cx="178" cy="46" r="7" fill={C1} />
    <Txt x={178} y={50} fill={INK} size={9} weight={700}>
      e
    </Txt>
    <Arrow x1={120} y1={102} x2={168} y2={54} color={GOLD} width={2} dash="4 4" />
    <path d="M196 54 q10 -12 20 0 t20 0 t20 0" fill="none" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
    <Txt x={238} y={40} fill={GOLD} size={9.5}>
      foton dipancarkan
    </Txt>
    <Txt x={160} y={158} fill={C1} size={10}>
      energi elektron terkuantisasi
    </Txt>
    <Txt x={160} y={172} fill={MUTE} size={8.5}>
      hanya bisa berpindah antar tingkat energi tertentu
    </Txt>
  </Frame>
);

export const laserScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={90} r={64} color={ROSE} opacity={0.24} />
    <Glow uid={uid} cx={296} cy={90} r={40} color="#ffffff" opacity={0.3} />
    <rect x="30" y="62" width="104" height="56" rx="10" fill="#2a1240" stroke={C1} strokeWidth="2" />
    <rect x="42" y="74" width="80" height="32" rx="6" fill={ROSE} fillOpacity="0.2" stroke={ROSE} strokeOpacity="0.5" />
    {[52, 68, 84, 100, 114].map((x) => (
      <circle key={x} cx={x} cy="90" r="4" fill={GOLD} opacity="0.8" />
    ))}
    <line x1="126" y1="90" x2="140" y2="90" stroke={ROSE} strokeWidth="10" />
    <rect x="134" y="74" width="8" height="32" rx="3" fill={C2} fillOpacity="0.7" />
    <line x1="142" y1="82" x2="288" y2="82" stroke={ROSE} strokeWidth="2.6" />
    <line x1="142" y1="90" x2="288" y2="90" stroke="#fda4af" strokeWidth="3.4" />
    <line x1="142" y1="98" x2="288" y2="98" stroke={ROSE} strokeWidth="2.6" />
    <Arrow x1={176} y1={118} x2={270} y2={118} color={ROSE} width={2.2} />
    <Txt x={223} y={136} fill="#fecdd3" size={9.5}>
      satu warna · sejajar · tidak menyebar
    </Txt>
    <Txt x={82} y={44} fill={C1} size={10.5} weight={700}>
      LASER
    </Txt>
    <Txt x={82} y={140} fill={MUTE} size={8.5}>
      cahaya diperkuat
    </Txt>
    <Txt x={160} y={162} fill={GOLD} size={9.5}>
      pancaran terstimulasi → berkas sangat terarah
    </Txt>
  </Frame>
);

function bladePath(cx: number, cy: number, angleDeg: number, r1: number, r2: number, spread = 30) {
  const a0 = ((angleDeg - spread) * Math.PI) / 180;
  const a1 = ((angleDeg + spread) * Math.PI) / 180;
  const x0 = cx + Math.cos(a0) * r1;
  const y0 = cy + Math.sin(a0) * r1;
  const x1 = cx + Math.cos(a1) * r1;
  const y1 = cy + Math.sin(a1) * r1;
  const x2 = cx + Math.cos(a1) * r2;
  const y2 = cy + Math.sin(a1) * r2;
  const x3 = cx + Math.cos(a0) * r2;
  const y3 = cy + Math.sin(a0) * r2;
  return `M ${x0} ${y0} A ${r1} ${r1} 0 0 1 ${x1} ${y1} L ${x2} ${y2} A ${r2} ${r2} 0 0 0 ${x3} ${y3} Z`;
}

export const radiationSymbolScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={86} r={80} color={GOLD} opacity={0.26} />
    <circle cx="160" cy="86" r="54" fill="#2a1240" stroke={GOLD} strokeWidth="3" />
    {[-90, 30, 150].map((deg) => (
      <path key={deg} d={bladePath(160, 86, deg, 13, 46, 30)} fill={GOLD} />
    ))}
    <circle cx="160" cy="86" r="10" fill={GOLD} />
    <circle cx="160" cy="86" r="58" fill="none" stroke={GOLD} strokeWidth="1.2" strokeDasharray="4 6" opacity="0.5" />
    <Txt x={160} y={160} fill={GOLD} size={11} weight={700}>
      zat radioaktif
    </Txt>
    <Txt x={160} y={174} fill={MUTE} size={8.5}>
      memancarkan sinar alfa, beta, atau gamma
    </Txt>
  </Frame>
);

export const relativityScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={160} cy={112} r={70} color={GOLD} opacity={0.28} />
    {Array.from({ length: 9 }).map((_, i) => {
      const x = 24 + i * 34;
      const bend = Math.max(0, 1 - Math.abs(x - 160) / 100) * 34;
      return <path key={`v${i}`} d={`M ${x} 34 Q ${x + (x < 160 ? 14 : x > 160 ? -14 : 0)} 96 ${x} ${150 - bend}`} fill="none" stroke={C2} strokeWidth="1.3" opacity="0.38" />;
    })}
    {[46, 68, 90, 112, 134].map((y, i) => {
      const bend = Math.max(0, 1 - Math.abs(y - 118) / 70) * 22;
      return <path key={`h${i}`} d={`M 24 ${y} Q 160 ${y + bend} 296 ${y}`} fill="none" stroke={C2} strokeWidth="1.3" opacity="0.38" />;
    })}
    <circle cx="160" cy="118" r="20" fill={GOLD} />
    <circle cx="160" cy="118" r="28" fill="none" stroke={GOLD} strokeWidth="1.6" opacity="0.45" />
    <circle cx="54" cy="46" r="9" fill="#e2e8f0" transform="rotate(-28 54 46)" />
    <polygon points="84,30 96,24 90,38" fill={C2} />
    <line x1="82" y1="46" x2="118" y2="34" stroke={C2} strokeWidth="1.6" strokeDasharray="3 3" opacity="0.7" />
    <Txt x={160} y={30} fill={GOLD} size={10.5} weight={700}>
      massa melengkungkan ruang-waktu
    </Txt>
    <Pill x={84} y={146} w={152} label="relativitas umum Einstein" color={C1} size={9} />
  </Frame>
);

export const xrayScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={70} cy={86} r={50} color={C2} opacity={0.3} />
    <rect x="34" y="58" width="62" height="54" rx="12" fill="#0d3554" stroke={C2} strokeWidth="2" />
    <circle cx="65" cy="85" r="14" fill={C2} fillOpacity="0.3" stroke={C2} strokeWidth="1.8" />
    <path d="M58 85 h14 M65 78 v14" stroke={C2} strokeWidth="1.8" strokeLinecap="round" />
    <polygon points="98,85 212,48 212,124" fill={C2} opacity="0.14" />
    <line x1="98" y1="85" x2="208" y2="56" stroke={C2} strokeWidth="1.4" opacity="0.6" />
    <line x1="98" y1="85" x2="212" y2="86" stroke={C2} strokeWidth="1.4" opacity="0.6" />
    <line x1="98" y1="85" x2="208" y2="116" stroke={C2} strokeWidth="1.4" opacity="0.6" />
    <rect x="208" y="42" width="82" height="92" rx="10" fill="#081824" stroke={C2} strokeOpacity="0.4" />
    <path d="M228 70 q10 -18 22 -4 q14 -6 20 8 q10 10 0 22 l-4 22 h-10 l-2 -16 q-8 4 -14 0 l-2 16 h-10 l-2 -24 q-8 -10 2 -24 z" fill={ROSE} opacity="0.35" />
    <g stroke="#f8fafc" strokeWidth="2.4" strokeLinecap="round" opacity="0.9">
      <line x1="232" y1="74" x2="240" y2="110" />
      <line x1="244" y1="72" x2="250" y2="108" />
      <line x1="256" y1="76" x2="260" y2="106" />
      <line x1="268" y1="86" x2="271" y2="106" />
    </g>
    <Txt x={65} y={44} fill={C2} size={10} weight={700}>
      tabung sinar-X
    </Txt>
    <Txt x={249} y={146} fill={MUTE} size={8.5}>
      tulang tampak terang
    </Txt>
    <Txt x={160} y={160} fill={C2} size={9.5}>
      sinar-X menembus jaringan lunak
    </Txt>
  </Frame>
);

export const gammaScene: SceneFn = (uid) => (
  <Frame uid={uid}>
    <Glow uid={uid} cx={52} cy={90} r={46} color={GOLD} opacity={0.34} />
    <circle cx="50" cy="90" r="20" fill={ROSE} fillOpacity="0.4" stroke={ROSE} strokeWidth="2" />
    <circle cx="44" cy="86" r="5" fill={ROSE} />
    <circle cx="56" cy="92" r="5" fill={C2} />
    <circle cx="46" cy="98" r="4" fill={C2} />
    <path d="M72 90 h26 l6 -12 l8 24 l8 -24 l8 24 l6 -12 h36" fill="none" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="170" y="54" width="20" height="72" rx="6" fill="#64748b" stroke="#cbd5e1" strokeOpacity="0.5" />
    <rect x="106" y="54" width="14" height="72" rx="5" fill="#64748b" opacity="0.7" />
    <path d="M138 90 h148" fill="none" stroke={GOLD} strokeWidth="2.6" />
    <path d="M286 90 l-66 -22 M286 90 l-66 22" fill="none" stroke={GOLD} strokeWidth="1.6" opacity="0.6" />
    <Txt x={160} y={44} fill={GOLD} size={11} weight={700}>
      sinar gamma γ
    </Txt>
    <Txt x={214} y={146} fill={MUTE} size={8.5}>
      daya tembus sangat tinggi
    </Txt>
    <Pill x={98} y={152} w={124} label="radioterapi & sterilisasi" color={C1} h={20} size={8.5} />
  </Frame>
);

export const halfLifeScene: SceneFn = (uid) => {
  const columns = [
    { x: 56, label: "awal", total: 8, left: 8 },
    { x: 124, label: "T½", total: 8, left: 4 },
    { x: 192, label: "2T½", total: 8, left: 2 },
    { x: 260, label: "3T½", total: 8, left: 1 },
  ];
  return (
    <Frame uid={uid}>
      <Glow uid={uid} cx={160} cy={92} r={88} color={C1} opacity={0.16} />
      <path d="M44 134 C 104 128, 120 104, 176 92 C 220 82, 248 70, 286 60" fill="none" stroke={C2} strokeWidth="2.2" strokeDasharray="5 5" opacity="0.65" />
      {columns.map((col) => (
        <g key={col.label}>
          {Array.from({ length: col.total }).map((_, i) => {
            const colIdx = i % 2;
            const rowIdx = Math.floor(i / 2);
            const active = i < col.left;
            return (
              <circle
                key={i}
                cx={col.x - 11 + colIdx * 22}
                cy={56 + rowIdx * 22}
                r="7.5"
                fill={active ? C1 : "#2a1240"}
                stroke={active ? "#fdf4ff" : C1}
                strokeOpacity={active ? 0.4 : 0.3}
                strokeWidth="1.4"
              />
            );
          })}
          <Txt x={col.x} y={144} fill={col.left === 0 ? MUTE : C1} size={9.5} weight={700}>
            {col.label}
          </Txt>
        </g>
      ))}
      <Txt x={160} y={164} fill={MUTE} size={9}>
        setiap satu waktu paruh, inti tersisa menjadi separuh
      </Txt>
    </Frame>
  );
};

export const modernScenes: Record<string, SceneFn> = {
  atom: atomScene,
  dualism: dualismScene,
  photon: photonScene,
  nucleus: nucleusScene,
  isotope: isotopeScene,
  quantum: quantumScene,
  laser: laserScene,
  "radiation-symbol": radiationSymbolScene,
  relativity: relativityScene,
  xray: xrayScene,
  gamma: gammaScene,
  "half-life": halfLifeScene,
};
