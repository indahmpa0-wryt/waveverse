import { Arrow, Backdrop, Cross, DoubleArrow, PALETTES, Pill, Txt, type SceneFn } from "./kit";

function SoundArcs({ x, y, dir = -1, color = "#e879f9", opacity = 1 }: { x: number; y: number; dir?: 1 | -1; color?: string; opacity?: number }) {
  return (
    <g opacity={opacity} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round">
      <path d={`M${x + dir * 4} ${y - 11} Q ${x - dir * 4} ${y} ${x + dir * 4} ${y + 11}`} />
      <path d={`M${x + dir * 14} ${y - 18} Q ${x + dir * 2} ${y} ${x + dir * 14} ${y + 18}`} opacity="0.75" />
      <path d={`M${x + dir * 24} ${y - 25} Q ${x + dir * 8} ${y} ${x + dir * 24} ${y + 25}`} opacity="0.5" />
    </g>
  );
}

export const teleponScene: SceneFn = (stage, uid) => {
  const p = PALETTES.bunyi;
  const cupLeft = (
    <g>
      <path d="M42 66 L94 77 L94 103 L42 114 Z" fill="#e9d5ff" fillOpacity="0.14" stroke="#e9d5ff" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="42" cy="90" rx="7" ry="24" fill="#1e1038" stroke="#e9d5ff" strokeWidth="2.5" />
      <line x1="94" y1="77" x2="94" y2="103" stroke="#fbbf24" strokeWidth="3" />
    </g>
  );
  const cupRight = (
    <g>
      <path d="M278 66 L226 77 L226 103 L278 114 Z" fill="#e9d5ff" fillOpacity="0.14" stroke="#e9d5ff" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="278" cy="90" rx="7" ry="24" fill="#1e1038" stroke="#e9d5ff" strokeWidth="2.5" />
      <line x1="226" y1="77" x2="226" y2="103" stroke="#fbbf24" strokeWidth="3" />
    </g>
  );
  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 5) && (
        <>
          <SoundArcs x={40} y={90} dir={-1} />
          {cupLeft}
          {cupRight}
          <line x1="94" y1="90" x2="226" y2="90" stroke="#f0abfc" strokeWidth="3.5" />
          <SoundArcs x={280} y={90} dir={1} color="#67e8f9" opacity={0.65} />
          <circle cx="122" cy="90" r="3" fill="#ffffff" opacity="0.8" />
          <circle cx="198" cy="90" r="3" fill="#ffffff" opacity="0.8" />
          <DoubleArrow x1={104} y1={104} x2={216} y2={104} color="#fbbf24" />
          <Pill x={92} y={142} w={136} label="benang tegang" color="#f0abfc" />
        </>
      )}
      {stage === 1 && (
        <>
          <path d="M110 56 L190 56 L170 134 L130 134 Z" fill="#e9d5ff" fillOpacity="0.12" stroke="#e9d5ff" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="150" cy="56" rx="40" ry="7" fill="#1e1038" stroke="#e9d5ff" strokeWidth="2.5" />
          <circle cx="150" cy="134" r="7" fill="#fbbf24" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="2" />
          <line x1="212" y1="88" x2="158" y2="128" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <circle cx="215" cy="85" r="6" fill="#cbd5e1" />
          <Arrow x1={196} y1={102} x2={166} y2={122} color="#fbbf24" />
          <Pill x={78} y={152} w={164} label="lubang kecil di dasar" color="#fbbf24" />
        </>
      )}
      {stage === 2 && (
        <>
          <path d="M100 48 L190 48 L168 130 L122 130 Z" fill="#e9d5ff" fillOpacity="0.12" stroke="#e9d5ff" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="145" cy="48" rx="45" ry="7" fill="#1e1038" stroke="#e9d5ff" strokeWidth="2.5" />
          <rect x="124" y="116" width="42" height="7" rx="3.5" fill="#fbbf24" />
          <circle cx="145" cy="130" r="4" fill="#fde68a" />
          <line x1="145" y1="130" x2="145" y2="168" stroke="#f0abfc" strokeWidth="3" />
          <Arrow x1={212} y1={118} x2={174} y2={122} color="#fbbf24" />
          <Txt x={230} y={110} fill="#fde68a" size={10}>
            klip / simpul
          </Txt>
          <Txt x={230} y={124} fill="#fde68a" size={10}>
            di dalam gelas
          </Txt>
          <Pill x={62} y={20} w={150} label="benang menembus dasar" color="#f0abfc" />
        </>
      )}
      {stage === 3 && (
        <>
          {cupLeft}
          {cupRight}
          <line x1="94" y1="90" x2="226" y2="90" stroke="#f0abfc" strokeWidth="3.5" />
          <DoubleArrow x1={94} y1={136} x2={226} y2={136} color="#fbbf24" />
          <Txt x={160} y={130} fill="#fde68a" size={11}>
            5 meter
          </Txt>
          <SoundArcs x={40} y={90} dir={-1} opacity={0.55} />
          <Pill x={72} y={152} w={176} label="suara terdengar jelas" color="#67e8f9" />
        </>
      )}
      {stage === 4 && (
        <>
          {cupLeft}
          {cupRight}
          <path d="M94 90 Q 160 152 226 90" fill="none" stroke="#f0abfc" strokeWidth="3.5" />
          <Cross x={160} y={142} />
          <Pill x={52} y={154} w={216} label="kendur → suara melemah / hilang" color="#fb7185" />
        </>
      )}
      {stage === 5 && (
        <>
          {cupLeft}
          {cupRight}
          <line x1="94" y1="90" x2="226" y2="90" stroke="#f0abfc" strokeWidth="3.5" />
          <path d="M146 90 Q 153 74 160 90 Q 167 106 174 90" fill="none" stroke="#fb7185" strokeWidth="2.5" />
          <rect x="151" y="46" width="18" height="42" rx="9" fill="#fbcfe8" />
          <rect x="155" y="50" width="10" height="14" rx="5" fill="#fdf2f8" />
          <Cross x={160} y={30} />
          <Pill x={62} y={152} w={196} label="disentuh jari → getaran teredam" color="#fb7185" />
        </>
      )}
    </>
  );
};

export const gelasAirScene: SceneFn = (stage, uid) => {
  const p = PALETTES.bunyi;
  const glass = (x: number, frac: number, w = 40, h = 64, topY = 64) => {
    const botW = w * 0.7;
    const bottomY = topY + h;
    const waterTop = bottomY - (h - 8) * frac;
    const t = (waterTop - topY) / h;
    const halfTop = (w / 2) * (1 - t) + (botW / 2) * t;
    return (
      <g key={`${x}-${frac}`}>
        <path
          d={`M${x - w / 2} ${topY} L${x + w / 2} ${topY} L${x + botW / 2} ${bottomY} L${x - botW / 2} ${bottomY} Z`}
          fill="#ffffff"
          fillOpacity="0.06"
          stroke="#f5d0fe"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d={`M${x - halfTop} ${waterTop} L${x + halfTop} ${waterTop} L${x + botW / 2 - 2} ${bottomY - 2} L${x - botW / 2 + 2} ${bottomY - 2} Z`}
          fill="#38bdf8"
          fillOpacity="0.5"
        />
        <line x1={x - halfTop} y1={waterTop} x2={x + halfTop} y2={waterTop} stroke="#bae6fd" strokeWidth="2" />
        <ellipse cx={x} cy={topY} rx={w / 2} ry="4" fill="none" stroke="#f5d0fe" strokeOpacity="0.6" strokeWidth="1.8" />
      </g>
    );
  };
  const note = (x: number, y: number, color = "#f0abfc") => (
    <g key={`${x}-${y}`}>
      <ellipse cx={x} cy={y} rx="6" ry="4.5" fill={color} transform={`rotate(-18 ${x} ${y})`} />
      <line x1={x + 5} y1={y - 1} x2={x + 5} y2={y - 22} stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d={`M${x + 5} ${y - 22} Q ${x + 15} ${y - 18} ${x + 14} ${y - 9}`} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 5) && (
        <>
          {[0.18, 0.45, 0.72, 0.95].map((f, i) => glass(68 + i * 62, f))}
          {note(84, 42, "#f0abfc")}
          {note(214, 36, "#67e8f9")}
          {note(244, 48, "#fbbf24")}
          <path d="M104 62 q 8 -10 16 0 M118 56 q 10 -14 20 0" fill="none" stroke="#f0abfc" strokeWidth="2" strokeLinecap="round" />
          <Pill x={46} y={150} w={228} label="air lebih banyak → nada lebih rendah" color="#f0abfc" />
        </>
      )}
      {stage === 1 && (
        <>
          {[0.18, 0.45, 0.72, 0.95].map((f, i) => glass(68 + i * 62, f, 42, 70))}
          {["50 ml", "100 ml", "150 ml", "200 ml"].map((label, i) => (
            <Txt key={label} x={68 + i * 62} y={152} fill="#f5d0fe" size={10}>
              {label}
            </Txt>
          ))}
          <Pill x={86} y={20} w={148} label="volume air bertingkat" color="#67e8f9" />
        </>
      )}
      {stage === 2 && (
        <>
          {glass(104, 0.45, 46, 76)}
          {glass(202, 0.8, 46, 76)}
          <line x1="246" y1="36" x2="214" y2="58" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="208" cy="62" rx="9" ry="6" fill="#cbd5e1" transform="rotate(-35 208 62)" />
          <path d="M182 50 q -6 8 0 16 M174 44 q -10 14 0 28" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
          <Pill x={72} y={152} w={176} label="ketuk perlahan dengan sendok" color="#fbbf24" />
        </>
      )}
      {stage === 3 && (
        <>
          {[0.95, 0.72, 0.45, 0.18].map((f, i) => glass(68 + i * 62, f))}
          {note(236, 44, "#67e8f9")}
          <Arrow x1={64} y1={150} x2={256} y2={150} color="#fbbf24" />
          <Txt x={68} y={142} fill="#fbbf24" size={10} anchor="start">
            rendah
          </Txt>
          <Txt x={252} y={142} fill="#fbbf24" size={10} anchor="end">
            tinggi
          </Txt>
          <Pill x={100} y={22} w={120} label="urutan nada" color="#f0abfc" />
        </>
      )}
      {stage === 4 && (
        <>
          {glass(140, 0.55, 68, 100, 42)}
          <rect x="228" y="42" width="14" height="100" rx="3" fill="#f5d0fe" fillOpacity="0.12" stroke="#f5d0fe" strokeOpacity="0.5" />
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={i} x1="228" y1={42 + i * 10} x2={i % 5 === 0 ? 238 : 234} y2={42 + i * 10} stroke="#f5d0fe" strokeWidth="1.3" />
          ))}
          <Txt x={258} y={94} fill="#f5d0fe" size={10} anchor="start">
            kolom
          </Txt>
          <Txt x={258} y={108} fill="#f5d0fe" size={10} anchor="start">
            udara
          </Txt>
          <Txt x={196} y={100} fill="#bae6fd" size={10} anchor="end">
            air
          </Txt>
          <Arrow x1={198} y1={104} x2={172} y2={112} color="#38bdf8" />
          <Pill x={82} y={154} w={156} label="ukur tinggi kolom" color="#67e8f9" />
        </>
      )}
      {stage === 5 && (
        <>
          {glass(80, 0.22, 44, 70)}
          {glass(160, 0.55, 44, 70)}
          {glass(240, 0.9, 44, 70)}
          {note(104, 48, "#fbbf24")}
          {note(184, 40, "#67e8f9")}
          {note(264, 50, "#f0abfc")}
          <Pill x={78} y={152} w={164} label="coba mainkan melodi" color="#f0abfc" />
        </>
      )}
    </>
  );
};

export const gemaScene: SceneFn = (stage, uid) => {
  const p = PALETTES.bunyi;
  const wall = (
    <g>
      <rect x="274" y="42" width="28" height="112" rx="3" fill="#6d28d9" fillOpacity="0.4" stroke="#c4b5fd" strokeOpacity="0.65" strokeWidth="2" />
      {[60, 80, 100, 120, 140].map((y) => (
        <line key={y} x1="276" y1={y} x2="300" y2={y} stroke="#c4b5fd" strokeOpacity="0.3" strokeWidth="1.5" />
      ))}
      <line x1="288" y1="44" x2="288" y2="152" stroke="#c4b5fd" strokeOpacity="0.25" strokeWidth="1.5" />
    </g>
  );
  const ground = <line x1="20" y1="154" x2="304" y2="154" stroke="#c4b5fd" strokeOpacity="0.35" strokeWidth="2" />;
  const clap = (x: number, y: number) => (
    <g>
      <rect x={x - 26} y={y - 24} width="34" height="9" rx="4" fill="#fbbf24" transform={`rotate(-32 ${x} ${y})`} />
      <rect x={x - 4} y={y - 24} width="34" height="9" rx="4" fill="#fde68a" transform={`rotate(32 ${x} ${y})`} />
      <path d={`M${x + 8} ${y - 32} l6 -8 M${x + 20} ${y - 28} l10 -6 M${x + 12} ${y - 20} l10 0`} stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
  const arcs = (
    <>
      <path d="M82 94 Q 172 48 272 84" fill="none" stroke="#f0abfc" strokeWidth="2.5" strokeDasharray="6 5" strokeLinecap="round" />
      <path d="M84 110 Q 176 150 272 100" fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeDasharray="6 5" strokeLinecap="round" />
      <Arrow x1={252} y1={78} x2={268} y2={84} color="#f0abfc" />
      <Arrow x1={100} y1={118} x2={86} y2={110} color="#67e8f9" />
    </>
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {ground}
      {wall}
      {(stage === 0 || stage > 6) && (
        <>
          {arcs}
          {clap(54, 104)}
          <g>
            <circle cx="158" cy="44" r="22" fill="#0f172a" fillOpacity="0.75" stroke="#67e8f9" strokeWidth="2.5" />
            <line x1="158" y1="44" x2="170" y2="32" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="158" cy="44" r="3" fill="#fde68a" />
          </g>
          <DoubleArrow x1={86} y1={140} x2={272} y2={140} color="#fbbf24" />
          <Txt x={178} y={168} fill="#fde68a" size={11}>
            s
          </Txt>
          <Pill x={42} y={20} w={92} label="v = 2s / t" color="#fbbf24" />
        </>
      )}
      {stage === 1 && (
        <>
          <rect x="54" y="130" width="218" height="14" rx="4" fill="#fbbf24" fillOpacity="0.16" stroke="#fbbf24" strokeOpacity="0.6" />
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={i} x1={54 + i * 21.8} y1="130" x2={54 + i * 21.8} y2={i % 5 === 0 ? 144 : 138} stroke="#fbbf24" strokeWidth="1.5" />
          ))}
          <Txt x={160} y={118} fill="#fde68a" size={13}>
            s ≥ 17 meter
          </Txt>
          <Pill x={82} y={32} w={152} label="permukaan keras & lebar" color="#f0abfc" />
        </>
      )}
      {stage === 2 && (
        <>
          <circle cx="70" cy="92" r="12" fill="#ddd6fe" />
          <path d="M50 154 Q 70 108 90 154 Z" fill="#a78bfa" fillOpacity="0.6" />
          <circle cx="112" cy="98" r="10" fill="#ddd6fe" />
          <path d="M94 154 Q 112 112 130 154 Z" fill="#c4b5fd" fillOpacity="0.5" />
          <g>
            <circle cx="182" cy="84" r="30" fill="#0f172a" fillOpacity="0.75" stroke="#67e8f9" strokeWidth="2.5" />
            <circle cx="182" cy="84" r="22" fill="none" stroke="#67e8f9" strokeOpacity="0.3" />
            <line x1="182" y1="84" x2="196" y2="70" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="182" cy="84" r="3" fill="#fde68a" />
            <Txt x={182} y={106} fill="#a5f3fc" size={9}>
              stopwatch
            </Txt>
          </g>
          <Pill x={62} y={160} w={196} label="satu pencatat, satu pembunyian" color="#fbbf24" />
        </>
      )}
      {stage === 3 && (
        <>
          {arcs}
          {clap(54, 104)}
          <path d="M70 98 l-10 0 l0 -10 M78 90 l8 -8 l8 8" fill="none" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
          <Pill x={54} y={160} w={212} label="bunyi asli lalu gema terdengar" color="#f0abfc" />
        </>
      )}
      {stage === 4 && (
        <>
          {arcs}
          {clap(54, 96)}
          <Pill x={44} y={20} w={120} label="ulangi 5–10 kali" color="#67e8f9" />
          <path d="M40 128 L92 128 L98 108 L104 140 L110 128 L156 128 L162 114 L168 138 L174 128 L264 128" fill="none" stroke="#f0abfc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <Txt x={112} y={170} fill="#f5d0fe" size={10}>
            dua lonjakan suara pada rekaman
          </Txt>
        </>
      )}
      {stage === 5 && (
        <>
          <rect x="34" y="42" width="252" height="92" rx="16" fill="#ffffff" fillOpacity="0.06" stroke="#c4b5fd" strokeOpacity="0.4" />
          <Txt x={160} y={82} fill="#fde68a" size={24} weight={700}>
            v = 2s / t
          </Txt>
          <Txt x={160} y={108} fill="#ddd6fe" size={11.5}>
            2 × 34 m / 0,20 s = 340 m/s
          </Txt>
          <Pill x={80} y={152} w={160} label="selisih terhadap 340 m/s" color="#67e8f9" />
        </>
      )}
      {stage === 6 && (
        <>
          <rect x="76" y="38" width="16" height="94" rx="8" fill="#f5d0fe" fillOpacity="0.15" stroke="#f0abfc" strokeWidth="2" />
          <rect x="79" y="86" width="10" height="44" rx="5" fill="#fb7185" />
          <circle cx="84" cy="142" r="14" fill="#fb7185" />
          <circle cx="80" cy="137" r="4" fill="#ffffff" opacity="0.4" />
          {[52, 64, 76, 88, 100, 112, 124].map((y) => (
            <line key={y} x1="92" y1={y} x2="100" y2={y} stroke="#f0abfc" strokeWidth="1.6" />
          ))}
          <Txt x={210} y={82} fill="#fde68a" size={16} weight={700}>
            v ≈ 331 + 0,6T
          </Txt>
          <Txt x={210} y={108} fill="#ddd6fe" size={11}>
            20 °C → 343 m/s
          </Txt>
          <Pill x={132} y={154} w={156} label="pengaruh suhu udara" color="#f0abfc" />
        </>
      )}
    </>
  );
};
