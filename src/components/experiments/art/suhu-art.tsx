import { Arrow, Backdrop, PALETTES, Pill, Txt, type SceneFn } from "./kit";

export const sendokScene: SceneFn = (stage, uid) => {
  const p = PALETTES.suhu;
  const cups = [
    { x: 72, label: "Logam", spoon: "#cbd5e1", width: 5, handleX: 90 },
    { x: 160, label: "Plastik", spoon: "#f472b6", width: 5.5, handleX: 178 },
    { x: 248, label: "Kayu", spoon: "#d97706", width: 6, handleX: 266 },
  ];
  const cup = (x: number, withSpoon: boolean, glow = 0) => (
    <g key={x}>
      <path d={`M${x - 26} 96 L${x + 26} 96 L${x + 20} 142 L${x - 20} 142 Z`} fill="#ffffff" fillOpacity="0.07" stroke="#fda4af" strokeOpacity="0.55" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={`M${x - 23} 106 L${x + 23} 106 L${x + 18} 140 L${x - 18} 140 Z`} fill="#fb923c" fillOpacity="0.25" />
      <line x1={x - 23} y1="106" x2={x + 23} y2="106" stroke="#fdba74" strokeWidth="2" />
      <path d={`M${x - 10} 86 q -6 -8 0 -16 M${x + 2} 86 q 6 -8 0 -16`} fill="none" stroke="#fecdd3" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
      {withSpoon &&
        (() => {
          const item = cups.find((c) => c.x === x)!;
          return (
            <g>
              {glow > 0 && <circle cx={item.handleX} cy={40} r={16 + glow * 6} fill="#fbbf24" opacity={0.16 + glow * 0.08} />}
              <line x1={x} y1="102" x2={item.handleX} y2="40" stroke={item.spoon} strokeWidth={item.width} strokeLinecap="round" />
              {glow > 0 && <line x1={x + 10} y1="66" x2={item.handleX} y2="40" stroke="#fde68a" strokeWidth={2.5} strokeLinecap="round" opacity={0.5 + glow * 0.2} />}
            </g>
          );
        })()}
    </g>
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 5) && (
        <>
          {cups.map((c) => cup(c.x, true, c.label === "Logam" ? 1 : 0))}
          {cups.map((c) => (
            <Txt key={c.label} x={c.x} y={160} fill="#fecdd3" size={10.5}>
              {c.label}
            </Txt>
          ))}
          <Pill x={28} y={16} w={96} label="konduksi kalor" color="#fbbf24" />
        </>
      )}
      {stage === 1 && (
        <>
          {cups.map((c) => cup(c.x, false))}
          <Txt x={160} y={166} fill="#fecdd3" size={10.5}>
            suhu air sama di ketiga gelas
          </Txt>
          <Pill x={72} y={20} w={176} label="air hangat 50–60 °C" color="#fb923c" />
        </>
      )}
      {stage === 2 && (
        <>
          {cups.map((c) => cup(c.x, true))}
          {cups.map((c) => (
            <Arrow key={c.x} x1={c.handleX} y1={24} x2={c.handleX} y2={36} color="#fde68a" width={2} />
          ))}
          <Pill x={72} y={156} w={176} label="masukkan pada saat bersamaan" color="#fbbf24" />
        </>
      )}
      {stage === 3 && (
        <>
          {cups.map((c) => cup(c.x, true, c.label === "Logam" ? 1.4 : 0))}
          <g>
            <rect x="78" y="10" width="18" height="42" rx="9" fill="#fbcfe8" />
            <rect x="82" y="14" width="10" height="14" rx="5" fill="#fdf2f8" />
          </g>
          <path d="M70 46 q -6 6 0 12 M104 46 q 6 6 0 12" fill="none" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
          <Pill x={62} y={156} w={196} label="1 menit: logam terasa hangat" color="#fbbf24" />
        </>
      )}
      {stage === 4 && (
        <>
          {cups.map((c) => cup(c.x, true, c.label === "Logam" ? 2 : c.label === "Plastik" ? 0.35 : 0))}
          <Txt x={44} y={34} fill="#fde68a" size={12} anchor="start">
            3 menit
          </Txt>
          <Pill x={54} y={156} w={212} label="gagang logam paling cepat panas" color="#fb923c" />
        </>
      )}
      {stage === 5 && (
        <>
          <Txt x={160} y={34} fill="#fde68a" size={11}>
            laju perpindahan kalor
          </Txt>
          {[
            { label: "Logam", w: 154, y: 56, color: "#fb923c", note: "konduktor" },
            { label: "Plastik", w: 64, y: 92, color: "#f472b6", note: "isolator" },
            { label: "Kayu", w: 38, y: 128, color: "#fbbf24", note: "isolator" },
          ].map((item) => (
            <g key={item.label}>
              <Txt x={40} y={item.y + 15} fill="#fecdd3" size={11} anchor="start">
                {item.label}
              </Txt>
              <rect x="102" y={item.y} width={item.w} height="20" rx="10" fill={item.color} fillOpacity="0.85" />
              <rect x="102" y={item.y} width={item.w} height="20" rx="10" fill={item.color} opacity="0.25" />
              <Txt x={112 + item.w} y={item.y + 14} fill={item.color} size={9.5} anchor="start">
                {item.note}
              </Txt>
            </g>
          ))}
          <Pill x={84} y={160} w={152} label="kalor: tinggi → rendah" color="#fb923c" />
        </>
      )}
    </>
  );
};

export const termometerScene: SceneFn = (stage, uid) => {
  const p = PALETTES.suhu;
  const bottle = (x: number, rawLevelY: number, strawTop = 22) => {
    const levelY = Math.min(104, Math.max(24, rawLevelY));
    return (
      <g transform={`translate(${x - 160} 0)`}>
        <rect x="124" y="80" width="72" height="70" rx="16" fill="#ffffff" fillOpacity="0.07" stroke="#fda4af" strokeOpacity="0.65" strokeWidth="2.5" />
        <rect x="130" y="100" width="60" height="44" rx="11" fill="#fb7185" fillOpacity="0.72" />
        <rect x="136" y="70" width="48" height="13" rx="6" fill="#e2e8f0" fillOpacity="0.55" />
        <rect x="154" y={strawTop} width="12" height={110 - strawTop} rx="5" fill="#e0f2fe" fillOpacity="0.2" stroke="#bae6fd" strokeOpacity="0.6" strokeWidth="1.5" />
        <rect x="156.5" y={levelY} width="7" height={108 - levelY} rx="3.5" fill="#fb7185" />
        <line x1="146" y1={levelY} x2="174" y2={levelY} stroke="#fde68a" strokeWidth="2" />
      </g>
    );
  };
  const ruler = () => (
    <g>
      <rect x="218" y="38" width="16" height="108" rx="4" fill="#ffffff" fillOpacity="0.08" stroke="#fda4af" strokeOpacity="0.55" strokeWidth="2" />
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1="218" y1={42 + i * 10.2} x2={i % 5 === 0 ? 226 : 223} y2={42 + i * 10.2} stroke="#fecdd3" strokeWidth="1.4" />
      ))}
      <Txt x={238} y={44} fill="#fde68a" size={9.5} anchor="start">
        100 °C
      </Txt>
      <Txt x={238} y={146} fill="#fecdd3" size={9.5} anchor="start">
        0 °C
      </Txt>
    </g>
  );
  const steam = (x: number, y: number) => (
    <path d={`M${x - 8} ${y} q -6 -9 0 -18 M${x + 4} ${y} q 7 -10 0 -20 M${x + 16} ${y} q -5 -8 0 -16`} fill="none" stroke="#fecdd3" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 6) && (
        <>
          {bottle(136, 54)}
          {ruler()}
          <Pill x={28} y={16} w={124} label="pemuaian zat cair" color="#fbbf24" />
        </>
      )}
      {stage === 1 && (
        <>
          {bottle(160, 64)}
          <Arrow x1={238} y1={44} x2={174} y2={44} color="#fde68a" />
          <Txt x={244} y={38} fill="#fde68a" size={10} anchor="start">
            sedotan
          </Txt>
          <Arrow x1={238} y1={82} x2={190} y2={78} color="#fde68a" />
          <Txt x={244} y={86} fill="#fde68a" size={10} anchor="start">
            plastisin
          </Txt>
          <Arrow x1={106} y1={120} x2={128} y2={120} color="#67e8f9" />
          <Txt x={100} y={124} fill="#a5f3fc" size={10} anchor="end">
            air berwarna
          </Txt>
          <Pill x={64} y={156} w={192} label="botol kaca + sedotan + segel" color="#fbbf24" />
        </>
      )}
      {stage === 2 && (
        <>
          {bottle(160, 104, 38)}
          <path d="M80 140 Q 160 180 240 140 L246 154 Q 160 196 74 154 Z" fill="#38bdf8" fillOpacity="0.22" stroke="#7dd3fc" strokeOpacity="0.6" strokeWidth="2" />
          {[
            [96, 142],
            [212, 140],
            [120, 152],
            [196, 152],
          ].map(([x, y]) => (
            <rect key={x} x={x} y={y} width="18" height="16" rx="4" fill="#bae6fd" fillOpacity="0.55" stroke="#e0f2fe" strokeOpacity="0.7" />
          ))}
          <Pill x={58} y={14} w={204} label="titik tetap bawah: es melebur" color="#67e8f9" />
        </>
      )}
      {stage === 3 && (
        <>
          {bottle(160, 46, 38)}
          <path d="M80 140 Q 160 180 240 140 L246 154 Q 160 196 74 154 Z" fill="#fb923c" fillOpacity="0.24" stroke="#fdba74" strokeOpacity="0.65" strokeWidth="2" />
          {steam(96, 132)}
          {steam(214, 130)}
          <Pill x={54} y={14} w={212} label="titik tetap atas: air mendidih" color="#fb923c" />
        </>
      )}
      {stage === 4 && (
        <>
          <rect x="140" y="26" width="24" height="130" rx="6" fill="#ffffff" fillOpacity="0.07" stroke="#fda4af" strokeOpacity="0.6" strokeWidth="2.5" />
          {Array.from({ length: 11 }).map((_, i) => {
            const y = 30 + i * 12.2;
            return (
              <g key={i}>
                <line x1="140" y1={y} x2={i % 5 === 0 ? 154 : 149} y2={y} stroke="#fecdd3" strokeWidth="1.6" />
                {i % 5 === 0 && (
                  <Txt x={132} y={y + 4} fill="#fde68a" size={11} anchor="end">
                    {100 - i * 10}
                  </Txt>
                )}
              </g>
            );
          })}
          <rect x="150" y="66" width="4" height="84" rx="2" fill="#fb7185" fillOpacity="0.7" />
          <Txt x={200} y={92} fill="#fecdd3" size={10.5} anchor="start">
            100 bagian
          </Txt>
          <Txt x={200} y={108} fill="#fecdd3" size={10.5} anchor="start">
            sama besar
          </Txt>
          <Pill x={74} y={160} w={172} label="setiap bagian = 10 °C" color="#fbbf24" />
        </>
      )}
      {stage === 5 && (
        <>
          {bottle(84, 102)}
          {bottle(236, 72)}
          <line x1="160" y1="30" x2="160" y2="150" stroke="#fda4af" strokeOpacity="0.3" strokeDasharray="4 6" />
          <Txt x={84} y={16} fill="#fecdd3" size={11}>
            air keran
          </Txt>
          <Txt x={236} y={16} fill="#fecdd3" size={11}>
            air hangat
          </Txt>
          <Pill x={40} y={156} w={88} label="30 °C" color="#67e8f9" />
          <Pill x={192} y={156} w={88} label="49 °C" color="#fb923c" />
        </>
      )}
      {stage === 6 && (
        <>
          <rect x="22" y="38" width="276" height="104" rx="16" fill="#ffffff" fillOpacity="0.06" stroke="#fda4af" strokeOpacity="0.4" />
          <Txt x={160} y={78} fill="#fde68a" size={15} weight={700}>
            T = (L − L₀) / (L₁₀₀ − L₀) × 100
          </Txt>
          <Txt x={160} y={108} fill="#fecdd3" size={11}>
            (6,0 − 2,0) / (10,0 − 2,0) × 100 = 50 °C
          </Txt>
          <Pill x={76} y={154} w={168} label="kalibrasi dua titik tetap" color="#fbbf24" />
        </>
      )}
    </>
  );
};

export const leburScene: SceneFn = (stage, uid) => {
  const p = PALETTES.suhu;
  const hotCup = (
    <g>
      <path d="M112 70 L208 70 L192 150 L128 150 Z" fill="#ffffff" fillOpacity="0.14" stroke="#fda4af" strokeOpacity="0.65" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M116 94 L204 94 L190 146 L130 146 Z" fill="#38bdf8" fillOpacity="0.22" />
      <line x1="116" y1="94" x2="204" y2="94" stroke="#bae6fd" strokeWidth="2" />
      {[
        [132, 88, -10],
        [154, 82, 6],
        [176, 90, -8],
      ].map(([x, y, r]) => (
        <rect key={x} x={x} y={y} width="26" height="22" rx="6" fill="#bae6fd" fillOpacity="0.75" stroke="#e0f2fe" strokeWidth="1.5" transform={`rotate(${r} ${x + 13} ${y + 11})`} />
      ))}
      <line x1="216" y1="30" x2="172" y2="112" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
      <circle cx="171" cy="115" r="8" fill="#fb7185" />
    </g>
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 6) && (
        <>
          {hotCup}
          <path d="M96 120 q -8 -10 0 -20 M226 118 q 8 -10 0 -20" fill="none" stroke="#fecdd3" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
          <Pill x={26} y={16} w={128} label="L = 334.000 J/kg" color="#fbbf24" />
          <Txt x={160} y={168} fill="#fecdd3" size={10}>
            es melebur, air hangat mendingin
          </Txt>
        </>
      )}
      {stage === 1 && (
        <>
          <g transform="translate(160 96) scale(0.78) translate(-160 -110)">
            <path d="M112 70 L208 70 L192 150 L128 150 Z" fill="#ffffff" fillOpacity="0.14" stroke="#fda4af" strokeOpacity="0.65" strokeWidth="2.5" />
            <path d="M116 90 L204 90 L190 146 L130 146 Z" fill="#38bdf8" fillOpacity="0.24" />
            <line x1="116" y1="90" x2="204" y2="90" stroke="#bae6fd" strokeWidth="2.2" />
          </g>
          <rect x="86" y="124" width="148" height="16" rx="6" fill="#475569" />
          <rect x="122" y="134" width="76" height="26" rx="7" fill="#0f172a" stroke="#fda4af" strokeWidth="2" />
          <Txt x={160} y={152} fill="#fecdd3" size={10}>
            m_a = 200 g
          </Txt>
          <Pill x={208} y={54} w={88} label="T_a = 40 °C" color="#fb923c" />
          <Txt x={160} y={26} fill="#fde68a" size={11}>
            timbang air hangat di gelas styrofoam
          </Txt>
        </>
      )}
      {stage === 2 && (
        <>
          <rect x="100" y="128" width="124" height="16" rx="6" fill="#475569" />
          <rect x="116" y="120" width="92" height="8" rx="3" fill="#fff7ed" />
          {[
            [130, 98, -8],
            [164, 94, 10],
          ].map(([x, y, r]) => (
            <rect key={x} x={x} y={y} width="28" height="24" rx="6" fill="#bae6fd" fillOpacity="0.8" stroke="#e0f2fe" strokeWidth="1.5" transform={`rotate(${r} ${x + 14} ${y + 12})`} />
          ))}
          <rect x="120" y="56" width="84" height="30" rx="8" fill="#0f172a" stroke="#fb923c" strokeWidth="2" />
          <Txt x={162} y={76} fill="#fdba74" size={13}>
            50 g
          </Txt>
          <Pill x={60} y={154} w={200} label="keringkan es lalu timbang cepat" color="#67e8f9" />
        </>
      )}
      {stage === 3 && (
        <>
          <g>
            <path d="M110 68 L210 68 L192 150 L128 150 Z" fill="#ffffff" fillOpacity="0.12" stroke="#fda4af" strokeOpacity="0.65" strokeWidth="2.5" />
            <path d="M114 92 L206 92 L190 146 L130 146 Z" fill="#38bdf8" fillOpacity="0.24" />
            <line x1="114" y1="92" x2="206" y2="92" stroke="#bae6fd" strokeWidth="2" />
            {[
              [128, 86, -12],
              [152, 82, 8],
              [176, 88, -6],
            ].map(([x, y, r]) => (
              <rect key={x} x={x} y={y} width="24" height="20" rx="6" fill="#bae6fd" fillOpacity="0.75" stroke="#e0f2fe" strokeWidth="1.5" transform={`rotate(${r} ${x + 12} ${y + 10})`} />
            ))}
          </g>
          <line x1="242" y1="28" x2="176" y2="96" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="172" cy="100" rx="9" ry="6" fill="#cbd5e1" transform="rotate(-40 172 100)" />
          <path d="M104 112 q 56 26 118 -6" fill="none" stroke="#fde68a" strokeWidth="2" strokeDasharray="4 5" />
          <Arrow x1={206} y1={108} x2={224} y2={98} color="#fde68a" width={2} />
          <Pill x={56} y={158} w={208} label="aduk sampai semua es melebur" color="#fbbf24" />
        </>
      )}
      {stage === 4 && (
        <>
          <rect x="148" y="26" width="24" height="104" rx="12" fill="#ffffff" fillOpacity="0.08" stroke="#fda4af" strokeOpacity="0.7" strokeWidth="2.5" />
          <rect x="153.5" y="84" width="13" height="42" rx="6.5" fill="#fb7185" />
          <circle cx="160" cy="142" r="18" fill="#fb7185" />
          <circle cx="154" cy="136" r="5" fill="#ffffff" opacity="0.35" />
          {[42, 54, 66, 78, 90, 102, 114].map((y) => (
            <line key={y} x1="172" y1={y} x2={y % 24 === 18 ? 186 : 181} y2={y} stroke="#fecdd3" strokeWidth="1.6" />
          ))}
          <Txt x={84} y={68} fill="#fde68a" size={15} weight={700}>
            T_c = 16 °C
          </Txt>
          <Txt x={84} y={86} fill="#fecdd3" size={10}>
            suhu campuran
          </Txt>
          <Pill x={58} y={160} w={204} label="ukur segera setelah es melebur" color="#fb923c" />
        </>
      )}
      {stage === 5 && (
        <>
          <rect x="24" y="34" width="272" height="112" rx="16" fill="#ffffff" fillOpacity="0.06" stroke="#fda4af" strokeOpacity="0.4" />
          <Txt x={160} y={62} fill="#fecdd3" size={11}>
            Q₁ = 0,2 × 4.200 × 24 = 20.160 J
          </Txt>
          <Txt x={160} y={84} fill="#fecdd3" size={11}>
            Q₂ = 0,05 × 4.200 × 16 = 3.360 J
          </Txt>
          <Txt x={160} y={112} fill="#fde68a" size={15} weight={700}>
            L = (Q₁ − Q₂) / m_es
          </Txt>
          <Txt x={160} y={136} fill="#a7f3d0" size={12}>
            L = 336.000 J/kg
          </Txt>
          <Pill x={80} y={154} w={160} label="sesuai Asas Black" color="#fbbf24" />
        </>
      )}
      {stage === 6 && (
        <>
          <Txt x={64} y={56} fill="#fde68a" size={10} anchor="start">
            acuan 334.000 J/kg
          </Txt>
          <line x1="62" y1="64" x2="290" y2="64" stroke="#fde68a" strokeWidth="1.6" strokeDasharray="5 5" />
          <line x1="62" y1="142" x2="292" y2="142" stroke="#fecdd3" strokeOpacity="0.5" strokeWidth="2" />
          {[
            { x: 88, top: 82, label: "1", value: "336" },
            { x: 150, top: 82, label: "2", value: "336" },
            { x: 212, top: 76, label: "3", value: "341,6" },
          ].map((bar) => (
            <g key={bar.label}>
              <rect x={bar.x} y={bar.top} width="38" height={142 - bar.top} rx="6" fill={bar.label === "3" ? "#fb923c" : "#fb7185"} />
              <Txt x={bar.x + 19} y={bar.top + 16} fill="#4c0519" size={9.5}>
                {bar.value}
              </Txt>
              <Txt x={bar.x + 19} y={158} fill="#fecdd3" size={10}>
                {bar.label}
              </Txt>
            </g>
          ))}
          <Txt x={232} y={162} fill="#fecdd3" size={9.5}>
            (× 1.000 J/kg)
          </Txt>
          <Pill x={64} y={16} w={128} label="selisih < 3%" color="#34d399" />
        </>
      )}
    </>
  );
};
