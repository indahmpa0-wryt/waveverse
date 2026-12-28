import {
  Arrow,
  Backdrop,
  Cross,
  PALETTES,
  Pill,
  Txt,
  type SceneFn,
} from "./kit";

export const rangkaianScene: SceneFn = (stage, uid) => {
  const p = PALETTES.listrik;
  const bulb = (
    x: number,
    y: number,
    lit: 0 | 1 | 2 = 1,
    label?: string,
  ) => (
    <g key={`${x}-${y}`}>
      {lit > 0 && (
        <circle
          cx={x}
          cy={y}
          r={lit === 2 ? 30 : 21}
          fill="#fde68a"
          opacity={lit === 2 ? 0.26 : 0.14}
        />
      )}
      <circle
        cx={x}
        cy={y}
        r="14"
        fill={lit === 0 ? "#1e293b" : lit === 2 ? "#fef08a" : "#fde68a"}
        fillOpacity={lit === 0 ? 0.85 : 1}
        stroke={lit === 0 ? "#64748b" : "#fbbf24"}
        strokeWidth="2.5"
      />
      <path
        d={`M${x - 6} ${y + 2} L${x - 2} ${y - 4} L${x + 1} ${y + 3} L${x + 5} ${y - 4}`}
        fill="none"
        stroke={lit === 0 ? "#64748b" : "#b45309"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x={x - 6} y={y + 12} width="12" height="6" rx="2" fill="#94a3b8" />
      {lit > 0 && (
        <>
          <line x1={x - 18} y1={y - 16} x2={x - 24} y2={y - 22} stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
          <line x1={x + 18} y1={y - 16} x2={x + 24} y2={y - 22} stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {label && (
        <Txt x={x} y={y + 32} fill="#bfdbfe" size={9.5}>
          {label}
        </Txt>
      )}
    </g>
  );
  const battery = (x: number, y: number, label = "3 V") => (
    <g>
      <rect x={x - 12} y={y - 8} width="24" height="16" rx="3" fill="#bfdbfe" />
      <rect x={x - 12} y={y - 8} width="8" height="16" rx="3" fill="#60a5fa" />
      <line x1={x + 12} y1={y} x2={x + 20} y2={y} stroke="#cbd5e1" strokeWidth="2.5" />
      <line x1={x - 20} y1={y} x2={x - 12} y2={y} stroke="#cbd5e1" strokeWidth="2.5" />
      <Txt x={x} y={y + 24} fill="#dbeafe" size={9.5}>
        {label}
      </Txt>
    </g>
  );
  const wire = (d: string, color = "#93c5fd") => (
    <path d={d} fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {stage === 1 && (
        <>
          {wire("M64 76 H104")}
          {wire("M132 76 H256")}
          {wire("M256 76 V132")}
          {wire("M64 76 V132")}
          {wire("M64 132 H176")}
          {wire("M216 132 H256")}
          {bulb(118, 76, 2)}
          {battery(196, 132, "")}
          <Txt x={196} y={112} fill="#dbeafe" size={9.5}>
            2 × AA = 3 V
          </Txt>
          <Pill x={60} y={10} w={200} label="satu lampu → menyala terang" color="#fbbf24" />
          <Txt x={160} y={168} fill="#bfdbfe" size={10}>
            pembanding kecerahan
          </Txt>
        </>
      )}
      {stage === 2 && (
        <>
          {wire("M52 62 H102")}
          {wire("M130 62 H182")}
          {wire("M210 62 H268")}
          {wire("M268 62 V124")}
          {wire("M52 62 V124")}
          {wire("M52 124 H140")}
          {wire("M180 124 H268")}
          {bulb(116, 62, 1, "L1")}
          {bulb(196, 62, 1, "L2")}
          {battery(160, 124, "3 V")}
          <Pill x={64} y={10} w={192} label="satu jalur, tanpa percabangan" color="#60a5fa" />
          <Txt x={160} y={168} fill="#fde68a" size={10}>
            seri → kedua lampu redup (masing-masing ±1,5 V)
          </Txt>
        </>
      )}
      {stage === 3 && (
        <>
          {wire("M52 62 H102")}
          {wire("M130 62 H182")}
          {wire("M210 62 H268")}
          {wire("M268 62 V124")}
          {wire("M52 62 V124")}
          {wire("M52 124 H140")}
          {wire("M180 124 H268")}
          {bulb(116, 62, 0, "L1")}
          <g>
            <circle cx="196" cy="62" r="14" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 3" />
            <Cross x={224} y={44} scale={0.9} />
            <Txt x={196} y={94} fill="#fda4af" size={9.5}>
              L2 dilepas
            </Txt>
          </g>
          {battery(160, 124, "3 V")}
          <Pill x={56} y={10} w={208} label="satu lampu dilepas → semua mati" color="#fb7185" />
          <Txt x={160} y={168} fill="#fda4af" size={10}>
            rangkaian terbuka, arus berhenti mengalir
          </Txt>
        </>
      )}
      {stage === 4 && (
        <>
          {wire("M52 56 V142")}
          {wire("M268 56 V142")}
          {wire("M52 56 H114")}
          {wire("M142 56 H268")}
          {wire("M52 100 H114")}
          {wire("M142 100 H268")}
          {wire("M52 142 H140")}
          {wire("M180 142 H268")}
          {bulb(128, 56, 2)}
          {bulb(128, 100, 2)}
          <Txt x={148} y={44} fill="#bfdbfe" size={9.5} anchor="start">
            L1
          </Txt>
          <Txt x={148} y={88} fill="#bfdbfe" size={9.5} anchor="start">
            L2
          </Txt>
          {battery(160, 142, "")}
          <Pill x={50} y={10} w={220} label="dua cabang, tegangan penuh 3 V" color="#fbbf24" />
          <Txt x={160} y={168} fill="#fde68a" size={10}>
            paralel → kedua lampu terang (3 V penuh)
          </Txt>
        </>
      )}
      {stage === 5 && (
        <>
          {wire("M52 56 V142")}
          {wire("M268 56 V142")}
          {wire("M52 56 H114")}
          {wire("M142 56 H268")}
          {wire("M52 100 H114")}
          {wire("M142 100 H268")}
          {wire("M52 142 H140")}
          {wire("M180 142 H268")}
          {bulb(128, 56, 2)}
          <Txt x={148} y={44} fill="#bfdbfe" size={9.5} anchor="start">
            L1
          </Txt>
          <g>
            <circle cx="128" cy="100" r="14" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 3" />
            <Cross x={152} y={82} scale={0.85} />
            <Txt x={168} y={92} fill="#fda4af" size={9.5} anchor="start">
              L2 dilepas
            </Txt>
          </g>
          {battery(160, 142, "")}
          <Pill x={48} y={10} w={224} label="L2 dilepas → L1 tetap menyala" color="#34d399" />
          <Txt x={160} y={168} fill="#a7f3d0" size={10}>
            cabang L1 tetap tertutup, arusnya tetap mengalir
          </Txt>
        </>
      )}
      {stage === 6 && (
        <>
          <rect x="24" y="38" width="132" height="96" rx="14" fill="#0f172a" stroke="#60a5fa" strokeWidth="2.5" />
          <rect x="38" y="50" width="104" height="40" rx="8" fill="#a3e635" fillOpacity="0.16" stroke="#a3e635" strokeOpacity="0.5" />
          <Txt x={90} y={78} fill="#bef264" size={21} weight={700}>
            3,0 V
          </Txt>
          <circle cx="58" cy="114" r="9" fill="#334155" stroke="#93c5fd" strokeWidth="2" />
          <circle cx="90" cy="114" r="9" fill="#334155" stroke="#93c5fd" strokeWidth="2" />
          <circle cx="122" cy="114" r="9" fill="#fbbf24" stroke="#fde68a" strokeWidth="2" />
          <Txt x={90} y={28} fill="#dbeafe" size={9.5}>
            multimeter (V⎓)
          </Txt>
          {wire("M156 62 H204 V72")}
          {wire("M204 72 H226")}
          {wire("M254 72 H280 V114")}
          {wire("M156 114 H280")}
          {bulb(240, 72, 2)}
          <Txt x={240} y={134} fill="#bfdbfe" size={9.5}>
            lampu
          </Txt>
          <Txt x={160} y={166} fill="#fde68a" size={10}>
            tegangan tiap cabang sama dengan sumber
          </Txt>
        </>
      )}
      {(stage === 0 || stage > 6) && (
        <>
          <rect x="8" y="34" width="148" height="110" rx="14" fill="#ffffff" fillOpacity="0.05" stroke="#60a5fa" strokeOpacity="0.4" />
          <Txt x={82} y={52} fill="#93c5fd" size={10} weight={700}>
            SERI
          </Txt>
          {wire("M28 78 H50", "#93c5fd")}
          {wire("M78 78 H88", "#93c5fd")}
          {wire("M116 78 H136", "#93c5fd")}
          {wire("M136 78 V112", "#93c5fd")}
          {wire("M28 78 V112", "#93c5fd")}
          {wire("M28 112 H68", "#93c5fd")}
          {wire("M96 112 H136", "#93c5fd")}
          {bulb(64, 78, 1)}
          {bulb(102, 78, 1)}
          <rect x="68" y="106" width="28" height="12" rx="3" fill="#bfdbfe" />
          <Txt x={82} y={137} fill="#bfdbfe" size={8.5}>
            redup · satu putus mati
          </Txt>
          <rect x="164" y="34" width="148" height="110" rx="14" fill="#ffffff" fillOpacity="0.05" stroke="#fbbf24" strokeOpacity="0.45" />
          <Txt x={238} y={52} fill="#fde68a" size={10} weight={700}>
            PARALEL
          </Txt>
          {wire("M182 70 H200", "#fbbf24")}
          {wire("M228 70 H288", "#fbbf24")}
          {wire("M182 98 H200", "#fbbf24")}
          {wire("M228 98 H288", "#fbbf24")}
          {wire("M182 70 V122", "#fbbf24")}
          {wire("M288 70 V122", "#fbbf24")}
          {wire("M182 122 H244", "#fbbf24")}
          {wire("M272 122 H288", "#fbbf24")}
          {bulb(214, 70, 2)}
          {bulb(214, 98, 2)}
          <rect x="244" y="116" width="28" height="12" rx="3" fill="#bfdbfe" />
          <Txt x={238} y={139} fill="#fde68a" size={8.5}>
            tetap terang · satu putus
          </Txt>
          <Pill x={86} y={154} w={148} label="seri vs paralel" color="#60a5fa" />
        </>
      )}
    </>
  );
};

export const elektromagnetScene: SceneFn = (stage, uid) => {
  const p = PALETTES.listrik;
  const clip = (x: number, y: number, rotate = 0, color = "#cbd5e1") => (
    <g key={`${x}-${y}-${rotate}`} transform={`rotate(${rotate} ${x} ${y})`}>
      <path
        d={`M${x} ${y} v10 a5 5 0 0 0 10 0 v-10 h-3 v10 a2 2 0 0 1 -4 0 v-10 Z`}
        fill={color}
      />
    </g>
  );
  const nail = (x1: number, y1: number, x2: number, y2: number, turns: number, glow = false) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const start = 0.28;
    const end = 0.78;
    const coils = Array.from({ length: turns }).map((_, i) => {
      const t1 = start + ((end - start) * i) / turns;
      const t2 = start + ((end - start) * (i + 1)) / turns;
      const cx = x1 + dx * ((t1 + t2) / 2);
      const cy = y1 + dy * ((t1 + t2) / 2);
      return (
        <path
          key={i}
          d={`M${x1 + dx * t1 + nx * 15} ${y1 + dy * t1 + ny * 15} Q ${cx + nx * 26} ${cy + ny * 26} ${x1 + dx * t2 - nx * 15} ${y1 + dy * t2 - ny * 15}`}
          fill="none"
          stroke="#fb923c"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      );
    });
    return (
      <g>
        {glow && (
          <>
            <ellipse cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} rx={len * 0.56} ry="28" fill="#60a5fa" opacity="0.12" />
            <path d={`M${x1 - 12} ${y1 - 10} q -10 -8 -2 -16 M${x1 - 14} ${y1 + 6} q -12 6 -6 14`} fill="none" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          </>
        )}
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
        <circle cx={x1} cy={y1} r="8" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="2" />
        <circle cx={x1 - 2} cy={y1 - 2} r="2.5" fill="#f8fafc" opacity="0.6" />
        {coils}
      </g>
    );
  };
  const battery = (x: number, y: number, count = 1) => (
    <g>
      {Array.from({ length: count }).map((_, i) => (
        <g key={i} transform={`translate(${i * 34} 0)`}>
          <rect x={x - 12} y={y - 9} width="24" height="18" rx="4" fill="#bfdbfe" />
          <rect x={x - 12} y={y - 9} width="8" height="18" rx="4" fill="#60a5fa" />
          <line x1={x + 12} y1={y} x2={x + 22} y2={y} stroke="#cbd5e1" strokeWidth="2.4" />
          <line x1={x - 20} y1={y} x2={x - 12} y2={y} stroke="#cbd5e1" strokeWidth="2.4" />
        </g>
      ))}
    </g>
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {stage === 1 && (
        <>
          {nail(66, 118, 246, 62, 9)}
          {clip(146, 82, 18)}
          {clip(166, 88, -28)}
          {clip(188, 78, 8)}
          <Arrow x1={152} y1={42} x2={174} y2={54} color="#fbbf24" />
          <Pill x={52} y={18} w={212} label="20 lilitan rapat & searah" color="#fb923c" />
          <Txt x={160} y={160} fill="#bfdbfe" size={10}>
            lilitkan kabel berisolasi pada paku
          </Txt>
        </>
      )}
      {stage === 2 && (
        <>
          <line x1="74" y1="66" x2="240" y2="66" stroke="#fb923c" strokeWidth="3" />
          <line x1="74" y1="66" x2="54" y2="94" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
          <line x1="240" y1="66" x2="262" y2="96" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
          {battery(112, 104)}
          {battery(210, 104)}
          <line x1="54" y1="94" x2="92" y2="104" stroke="#fb923c" strokeWidth="3" />
          <line x1="132" y1="104" x2="190" y2="104" stroke="#fb923c" strokeWidth="3" />
          <line x1="242" y1="94" x2="262" y2="96" stroke="#fb923c" strokeWidth="3" />
          <rect x="84" y="96" width="18" height="14" rx="3" fill="#fde68a" opacity="0.85" />
          <rect x="250" y="88" width="18" height="14" rx="3" fill="#fde68a" opacity="0.85" />
          <rect x="154" y="96" width="16" height="14" rx="3" fill="#fde68a" opacity="0.85" />
          <Txt x={84} y={128} fill="#fde68a" size={9.5}>
            selotip
          </Txt>
          <Txt x={160} y={146} fill="#dbeafe" size={10}>
            2 baterai AA seri → 3 V
          </Txt>
          <Pill x={66} y={22} w={188} label="kutub + dan − terhubung" color="#60a5fa" />
        </>
      )}
      {stage === 3 && (
        <>
          {nail(40, 88, 190, 88, 8, true)}
          {clip(166, 106, 82)}
          {clip(174, 104, 38)}
          {clip(172, 112, -42)}
          {clip(160, 114, 14)}
          {clip(180, 102, -8)}
          <Txt x={164} y={152} fill="#fde68a" size={11}>
            5 klip
          </Txt>
          <g>
            <circle cx="268" cy="86" r="25" fill="#0f172a" stroke="#93c5fd" strokeWidth="2.5" />
            <circle cx="268" cy="86" r="18" fill="none" stroke="#93c5fd" strokeOpacity="0.3" />
            <line x1="268" y1="86" x2="282" y2="74" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" />
            <Txt x={268} y={102} fill="#93c5fd" size={8.5}>
              N
            </Txt>
            <Txt x={268} y={66} fill="#cbd5e1" size={8.5}>
              kompas
            </Txt>
          </g>
          <Pill x={48} y={20} w={196} label="paku menjadi magnet sementara" color="#34d399" />
        </>
      )}
      {stage === 4 && (
        <>
          {nail(34, 84, 188, 84, 8)}
          {clip(160, 142, 24, "#94a3b8")}
          {clip(176, 148, -32, "#94a3b8")}
          {clip(146, 150, 60, "#94a3b8")}
          {clip(188, 138, 8, "#94a3b8")}
          <line x1="188" y1="84" x2="214" y2="96" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
          <line x1="214" y1="96" x2="234" y2="74" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 5" />
          <Cross x={228} y={88} />
          <Pill x={50} y={20} w={214} label="arus diputus → klip langsung jatuh" color="#fb7185" />
          <Txt x={232} y={148} fill="#bfdbfe" size={9.5}>
            magnet hilang
          </Txt>
        </>
      )}
      {stage === 5 && (
        <>
          {[
            { x: 58, turns: 3, clips: 3, label: "20" },
            { x: 160, turns: 5, clips: 7, label: "40" },
            { x: 262, turns: 7, clips: 11, label: "60" },
          ].map((item) => (
            <g key={item.label}>
              <rect x={item.x - 42} y="36" width="84" height="112" rx="12" fill="#ffffff" fillOpacity="0.05" stroke="#60a5fa" strokeOpacity="0.35" />
              {nail(item.x - 26, 74, item.x + 26, 110, item.turns)}
              <Txt x={item.x} y={58} fill="#93c5fd" size={11} weight={700}>
                {item.label} lilitan
              </Txt>
              {Array.from({ length: item.clips }).map((_, i) => (
                <circle
                  key={i}
                  cx={item.x - 24 + (i % 6) * 9}
                  cy={128 + Math.floor(i / 6) * 9}
                  r="4"
                  fill="#e2e8f0"
                  stroke="#94a3b8"
                  strokeWidth="1.2"
                />
              ))}
            </g>
          ))}
          <Pill x={70} y={156} w={180} label="makin banyak lilitan → makin kuat" color="#fbbf24" />
        </>
      )}
      {stage === 6 && (
        <>
          <rect x="24" y="30" width="150" height="120" rx="14" fill="#ffffff" fillOpacity="0.05" stroke="#34d399" strokeOpacity="0.45" />
          {nail(44, 86, 154, 86, 11, true)}
          {battery(64, 132, 2)}
          <line x1="44" y1="86" x2="44" y2="132" stroke="#fb923c" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="154" y1="86" x2="160" y2="132" stroke="#fb923c" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="86" y1="132" x2="160" y2="132" stroke="#fb923c" strokeWidth="2.6" />
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={i} cx={138 + (i % 4) * 10} cy={52 + Math.floor(i / 4) * 10} r="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.2" />
          ))}
          <Txt x={242} y={56} fill="#dbeafe" size={10}>
            pelajaran:
          </Txt>
          <Txt x={242} y={74} fill="#fde68a" size={10.5}>
            N banyak
          </Txt>
          <Txt x={242} y={90} fill="#fde68a" size={10.5}>
            + arus besar
          </Txt>
          <Txt x={242} y={106} fill="#a7f3d0" size={10.5}>
            = magnet kuat
          </Txt>
          <Pill x={72} y={156} w={178} label="60 lilitan + 2 baterai → 16 klip" color="#34d399" />
        </>
      )}
      {(stage === 0 || stage > 6) && (
        <>
          {nail(74, 104, 240, 104, 10, true)}
          {clip(214, 120, 78)}
          {clip(222, 114, 22)}
          {clip(206, 124, -44)}
          {clip(230, 112, -10)}
          {battery(102, 144, 2)}
          <line x1="74" y1="104" x2="70" y2="144" stroke="#fb923c" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="240" y1="104" x2="242" y2="144" stroke="#fb923c" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="122" y1="144" x2="222" y2="144" stroke="#fb923c" strokeWidth="2.6" />
          <g>
            <circle cx="276" cy="58" r="22" fill="#0f172a" stroke="#93c5fd" strokeWidth="2.5" />
            <line x1="276" y1="58" x2="289" y2="48" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" />
            <Txt x={276} y={72} fill="#93c5fd" size={8}>
              kompas
            </Txt>
          </g>
          <Pill x={76} y={18} w={168} label="elektromagnet dari paku" color="#60a5fa" />
          <Txt x={160} y={170} fill="#bfdbfe" size={10}>
            arus listrik menghasilkan medan magnet
          </Txt>
        </>
      )}
    </>
  );
};

export const induksiScene: SceneFn = (stage, uid) => {
  const p = PALETTES.listrik;
  const magnet = (x: number, y: number, flip = false, w = 58) => (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <rect x={-w / 2} y="-10" width={w / 2} height="20" rx="3" fill="#f87171" />
      <rect x="0" y="-10" width={w / 2} height="20" rx="3" fill="#60a5fa" />
      <text x={-w / 4} y="3.5" fill="#fff5f5" fontSize="10" fontWeight="700" fontFamily="var(--font-sans), sans-serif" textAnchor="middle">
        N
      </text>
      <text x={w / 4} y="3.5" fill="#eff6ff" fontSize="10" fontWeight="700" fontFamily="var(--font-sans), sans-serif" textAnchor="middle">
        S
      </text>
    </g>
  );
  const coil = (cx: number, cy: number, width = 52, height = 44, color = "#fb923c", dense = false) => (
    <g>
      <rect x={cx - width / 2} y={cy - height / 2} width={width} height={height} rx="8" fill="#ffffff" fillOpacity="0.06" stroke={color} strokeOpacity="0.7" strokeWidth="2.2" />
      {Array.from({ length: dense ? 12 : 7 }).map((_, i) => {
        const x = cx - width / 2 + ((i + 0.5) * width) / (dense ? 12 : 7);
        return (
          <line
            key={i}
            x1={x}
            y1={cy - height / 2 + 2}
            x2={x}
            y2={cy + height / 2 - 2}
            stroke="#fdba74"
            strokeWidth={dense ? 1.6 : 2}
            opacity="0.85"
          />
        );
      })}
      <ellipse cx={cx} cy={cy} rx={width / 2 - 7} ry={height / 2 - 5} fill="#0b1736" stroke="#fdba74" strokeOpacity="0.5" strokeWidth="1.5" />
    </g>
  );
  const meter = (x: number, y: number, value: string, angle: number, color = "#67e8f9") => (
    <g>
      <rect x={x - 44} y={y - 34} width="88" height="68" rx="10" fill="#0f172a" stroke={color} strokeWidth="2.2" />
      <rect x={x - 32} y={y - 24} width="64" height="24" rx="5" fill={color} fillOpacity="0.14" stroke={color} strokeOpacity="0.35" />
      <text x={x} y={y - 7} fill={color} fontSize="15" fontWeight="700" fontFamily="var(--font-sans), sans-serif" textAnchor="middle">
        {value}
      </text>
      <circle cx={x} cy={y + 14} r="11" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
      <line
        x1={x}
        y1={y + 14}
        x2={x + Math.sin((angle * Math.PI) / 180) * 9}
        y2={y + 14 - Math.cos((angle * Math.PI) / 180) * 9}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx={x} cy={y + 14} r="2" fill={color} />
    </g>
  );
  const coilWithMeter = (cx: number, cy: number, width: number, height: number, mx: number, my: number) => (
    <>
      <path d={`M${cx - width / 2} ${cy + height / 2} V${cy + height / 2 + 22} H${mx - 28} V${my + 34}`} fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      <path d={`M${cx + width / 2} ${cy + height / 2} V${cy + height / 2 + 34} H${mx + 28} V${my + 34}`} fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
    </>
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 6) && (
        <>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M170 ${50 + i * 14} Q 220 ${44 + i * 14} 250 ${58 + i * 14}`}
              fill="none"
              stroke="#93c5fd"
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity="0.7"
            />
          ))}
          {magnet(158, 82)}
          <Arrow x1={196} y1={70} x2={228} y2={70} color="#fbbf24" />
          {coil(238, 82, 44, 46, "#fb923c", true)}
          {coilWithMeter(238, 82, 44, 46, 264, 132)}
          {meter(264, 140, "+22 mV", 48)}
          <Pill x={38} y={18} w={164} label="induksi elektromagnetik" color="#60a5fa" />
          <Txt x={126} y={164} fill="#bfdbfe" size={9.5}>
            gerakkan magnet di dalam kumparan
          </Txt>
        </>
      )}
      {stage === 1 && (
        <>
          <rect x="106" y="42" width="108" height="98" rx="10" fill="#ffffff" fillOpacity="0.07" stroke="#93c5fd" strokeOpacity="0.6" strokeWidth="2.5" />
          <ellipse cx="160" cy="42" rx="54" ry="10" fill="#0b1736" stroke="#93c5fd" strokeOpacity="0.7" strokeWidth="2.5" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d={`M${112 + i * 8.6} 44 Q ${112 + i * 8.6 + 4} 90 ${112 + i * 8.6} 138`}
              fill="none"
              stroke="#fb923c"
              strokeWidth="2.4"
              opacity="0.9"
            />
          ))}
          <path d="M114 80 Q 122 76 130 80 M190 80 Q 198 76 206 80" fill="none" stroke="#fdba74" strokeWidth="2" opacity="0.5" />
          <Pill x={84} y={16} w={152} label="300 lilitan kawat tembaga" color="#fb923c" />
          <Txt x={160} y={160} fill="#bfdbfe" size={10}>
            gulungan tisu / pipa sebagai kerangka
          </Txt>
        </>
      )}
      {stage === 2 && (
        <>
          {coil(118, 76, 50, 44)}
          <path d="M93 98 V136 H258 V116" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M143 98 V124 H222 V116" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
          {meter(240, 82, "0 mV", 0)}
          <Txt x={160} y={152} fill="#bfdbfe" size={9.5}>
            multimeter mode DC (mV)
          </Txt>
          <Txt x={160} y={168} fill="#93c5fd" size={9.5}>
            jarum di posisi nol sebelum magnet digerakkan
          </Txt>
          <Pill x={54} y={14} w={212} label="kupas ujung kawat, jepit ke probe" color="#60a5fa" />
        </>
      )}
      {stage === 3 && (
        <>
          {[0, 1, 2].map((i) => (
            <line key={i} x1="143" y1={68 + i * 8} x2="161" y2={68 + i * 8} stroke="#93c5fd" strokeWidth="2" strokeDasharray="4 4" opacity="0.65" />
          ))}
          {magnet(112, 76)}
          <Arrow x1={140} y1={50} x2={157} y2={50} color="#fbbf24" />
          <Txt x={150} y={41} fill="#fde68a" size={10}>
            pelan
          </Txt>
          {coil(186, 78, 46, 46)}
          <path d="M163 101 V140 H280 V126" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M209 101 V128 H244 V126" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
          {meter(262, 92, "+6 mV", 18)}
          <Pill x={48} y={154} w={200} label="masuk perlahan → simpangan kecil" color="#60a5fa" />
        </>
      )}
      {stage === 4 && (
        <>
          {coil(160, 84, 54, 48)}
          {magnet(160, 84)}
          <Txt x={160} y={46} fill="#fde68a" size={11}>
            magnet diam di dalam kumparan
          </Txt>
          <path d="M133 108 V140 H274 V126" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M187 108 V128 H238 V126" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
          {meter(256, 92, "0 mV", 0)}
          <Pill x={48} y={154} w={224} label="fluks tidak berubah → GGL = 0" color="#fb7185" />
        </>
      )}
      {stage === 5 && (
        <>
          {coil(140, 74, 54, 44)}
          {magnet(82, 74, false, 52)}
          {magnet(200, 74, true, 52)}
          <Arrow x1={70} y1={38} x2={102} y2={38} color="#fbbf24" />
          <Arrow x1={214} y1={38} x2={182} y2={38} color="#fb7185" />
          <Txt x={86} y={28} fill="#fde68a" size={10}>
            masuk cepat
          </Txt>
          <Txt x={198} y={28} fill="#fda4af" size={10}>
            keluar cepat
          </Txt>
          <path d="M113 96 V140 H290 V128" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M167 96 V130 H254 V128" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
          {meter(272, 94, "±22 mV", 42)}
          <Pill x={48} y={154} w={224} size={9.5} label="arah simpangan berlawanan (Hukum Lenz)" color="#60a5fa" />
        </>
      )}
      {stage === 6 && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M124 ${60 + i * 8} Q 140 ${58 + i * 8} 155 ${64 + i * 8}`} fill="none" stroke="#93c5fd" strokeWidth="2.2" strokeDasharray="4 4" opacity="0.75" />
          ))}
          {magnet(96, 66, false, 52)}
          {magnet(96, 92, false, 52)}
          <Arrow x1={130} y1={42} x2={154} y2={42} color="#fbbf24" width={2.5} />
          <Txt x={128} y={31} fill="#fde68a" size={10}>
            dua magnet, cepat
          </Txt>
          {coil(180, 82, 46, 50, "#fb923c", true)}
          <path d="M157 107 V140 H280 V126" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M203 107 V128 H244 V126" fill="none" stroke="#93c5fd" strokeWidth="2.4" strokeLinecap="round" />
          {meter(262, 92, "+40 mV", 56)}
          <Pill x={40} y={154} w={240} label="magnet lebih kuat → GGL lebih besar" color="#34d399" />
        </>
      )}
    </>
  );
};
