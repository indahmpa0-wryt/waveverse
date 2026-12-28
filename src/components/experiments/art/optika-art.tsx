import { Arrow, Backdrop, Check, Cross, DoubleArrow, PALETTES, Pill, Txt, type SceneFn } from "./kit";

const GOLD = "#fbbf24";

export const pembiasanScene: SceneFn = (stage, uid) => {
  const p = PALETTES.optika;
  const drawGlass = (water = true) => (
    <g>
      <path d="M122 62 L198 62 L186 148 L134 148 Z" fill="#ffffff" fillOpacity="0.05" stroke="#fde68a" strokeOpacity="0.55" strokeWidth="2.5" strokeLinejoin="round" />
      {water && (
        <>
          <path d="M124 88 L196 88 L186 146 L134 146 Z" fill="#38bdf8" fillOpacity="0.32" />
          <line x1="124" y1="88" x2="196" y2="88" stroke="#bae6fd" strokeWidth="2.5" />
        </>
      )}
      <ellipse cx="160" cy="62" rx="38" ry="6" fill="none" stroke="#fde68a" strokeOpacity="0.6" strokeWidth="2" />
    </g>
  );
  const eye = (x: number, y: number) => (
    <g>
      <path d={`M${x - 20} ${y} Q ${x} ${y - 15} ${x + 20} ${y} Q ${x} ${y + 15} ${x - 20} ${y} Z`} fill="#fff7ed" fillOpacity="0.16" stroke="#fde68a" strokeWidth="2" />
      <circle cx={x} cy={y} r="6" fill="#fde68a" />
      <circle cx={x} cy={y} r="2.8" fill="#1c1917" />
    </g>
  );
  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 5) && (
        <>
          {drawGlass(true)}
          <line x1="160" y1="66" x2="160" y2="152" stroke="#fde68a" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 5" />
          <line x1="146" y1="24" x2="160" y2="88" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
          <line x1="160" y1="88" x2="176" y2="138" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
          <circle cx="160" cy="88" r="4" fill="#fff7ed" />
          <line x1="174" y1="122" x2="186" y2="88" stroke="#fef3c7" strokeWidth="2.5" />
          <line x1="186" y1="88" x2="274" y2="64" stroke="#fef3c7" strokeWidth="2.5" />
          <Arrow x1={244} y1={72} x2={274} y2={64} color="#fde68a" width={1.5} />
          {eye(288, 62)}
          <Pill x={34} y={16} w={126} label="pembiasan cahaya" color="#fbbf24" />
          <Txt x={216} y={128} fill="#bae6fd" size={10}>
            garis normal
          </Txt>
        </>
      )}
      {stage === 1 && (
        <>
          {drawGlass(true)}
          <Arrow x1={206} y1={40} x2={190} y2={62} color="#67e8f9" />
          <Txt x={242} y={42} fill="#bae6fd" size={10}>
            air 3/4 gelas
          </Txt>
          <Pill x={72} y={154} w={176} label="air tenang, gelas bening" color="#fbbf24" />
        </>
      )}
      {stage === 2 && (
        <>
          {drawGlass(true)}
          <line x1="146" y1="24" x2="160" y2="88" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
          <line x1="160" y1="88" x2="176" y2="138" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
          <circle cx="160" cy="88" r="5" fill="#fff7ed" />
          <Arrow x1={232} y1={82} x2={172} y2={88} color="#fbbf24" />
          <Txt x={256} y={74} fill="#fde68a" size={10.5}>
            tampak bengkok
          </Txt>
          <Pill x={72} y={154} w={176} label="amati dari samping" color="#fbbf24" />
        </>
      )}
      {stage === 3 && (
        <>
          {drawGlass(true)}
          <line x1="146" y1="24" x2="160" y2="88" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
          <line x1="160" y1="88" x2="176" y2="138" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
          <line x1="174" y1="122" x2="186" y2="88" stroke="#fef3c7" strokeWidth="2.5" />
          <line x1="186" y1="88" x2="270" y2="66" stroke="#fef3c7" strokeWidth="2.5" />
          <line x1="150" y1="128" x2="272" y2="70" stroke="#fda4af" strokeWidth="1.8" strokeDasharray="5 5" />
          {eye(286, 64)}
          <Txt x={212} y={110} fill="#fda4af" size={9.5}>
            perpanjangan sinar
          </Txt>
          <Pill x={56} y={154} w={208} label="posisi bayangan tampak bergeser" color="#fbbf24" />
        </>
      )}
      {stage === 4 && (
        <>
          {drawGlass(false)}
          <line x1="144" y1="24" x2="178" y2="140" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
          <Check x={252} y={72} color="#34d399" scale={1.5} />
          <Txt x={228} y={108} fill="#a7f3d0" size={11}>
            tampak lurus
          </Txt>
          <Pill x={64} y={154} w={192} label="tanpa air → pensil lurus" color="#34d399" />
        </>
      )}
      {stage === 5 && (
        <>
          <path d="M50 100 Q 160 124 270 100 Q 214 168 160 168 Q 106 168 50 100 Z" fill="#ffffff" fillOpacity="0.05" stroke="#fde68a" strokeOpacity="0.5" strokeWidth="2.5" />
          <path d="M64 112 Q 160 132 256 112 Q 210 160 160 160 Q 110 160 64 112 Z" fill="#38bdf8" fillOpacity="0.3" />
          <ellipse cx="160" cy="146" rx="15" ry="5.5" fill={GOLD} />
          <ellipse cx="160" cy="146" rx="7" ry="2.3" fill="none" stroke="#92400e" strokeOpacity="0.5" />
          <ellipse cx="160" cy="124" rx="15" ry="5.5" fill="none" stroke="#fde68a" strokeWidth="2" strokeDasharray="4 4" />
          <Arrow x1={178} y1={132} x2={178} y2={112} color="#fbbf24" />
          <line x1="170" y1="138" x2="204" y2="116" stroke="#fef3c7" strokeWidth="2.2" />
          <line x1="204" y1="116" x2="270" y2="76" stroke="#fef3c7" strokeWidth="2.2" />
          {eye(286, 70)}
          <Pill x={66} y={154} w={188} label="koin tampak lebih dangkal" color="#fbbf24" />
        </>
      )}
    </>
  );
};

export const kameraScene: SceneFn = (stage, uid) => {
  const p = PALETTES.optika;
  const flame = (x: number, y: number, s = 1, rotate = 0) => (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <path d="M0 10 C -11 5 -10 -5 0 -18 C 10 -5 11 5 0 10 Z" fill="#fb923c" />
      <path d="M0 8 C -5 4 -5 -1 0 -8 C 5 -1 5 4 0 8 Z" fill="#fde68a" />
    </g>
  );
  const box = (x = 92) => (
    <g>
      <rect x={x} y="54" width="162" height="94" rx="8" fill="#ffffff" fillOpacity="0.06" stroke="#fcd34d" strokeOpacity="0.55" strokeWidth="2.5" />
      <rect x={x + 146} y="60" width="11" height="82" rx="3" fill="#fff7ed" fillOpacity="0.9" />
      <circle cx={x} cy="102" r="3.5" fill="#fef3c7" />
    </g>
  );
  const candle = (x = 50) => (
    <g>
      <rect x={x - 8} y="106" width="16" height="38" rx="3" fill="#fde68a" />
      <path d={`M${x - 8} 116 h16 M${x - 8} 128 h16`} stroke="#f59e0b" strokeWidth="2" opacity="0.6" />
      <line x1={x} y1="106" x2={x} y2="100" stroke="#78350f" strokeWidth="2" />
      {flame(x, 90, 1)}
    </g>
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 6) && (
        <>
          {candle(50)}
          <line x1="50" y1="74" x2="92" y2="102" stroke="#fbbf24" strokeWidth="2" />
          <line x1="50" y1="102" x2="92" y2="102" stroke="#fb923c" strokeWidth="1.8" opacity="0.75" />
          <line x1="92" y1="102" x2="238" y2="132" stroke="#fbbf24" strokeWidth="2" />
          <line x1="92" y1="102" x2="238" y2="72" stroke="#fb923c" strokeWidth="1.8" opacity="0.85" />
          {box()}
          {flame(250, 80, 0.72, 180)}
          <Pill x={32} y={16} w={132} label="kamera lubang jarum" color="#fbbf24" />
          <Txt x={160} y={166} fill="#fde68a" size={10}>
            tanpa lensa — cahaya merambat lurus
          </Txt>
        </>
      )}
      {stage === 1 && (
        <>
          {box(86)}
          <rect x="80" y="78" width="12" height="48" rx="3" fill="#cbd5e1" fillOpacity="0.8" />
          <circle cx="86" cy="102" r="3" fill="#1c1917" stroke="#fde68a" strokeWidth="1.5" />
          <line x1="142" y1="64" x2="94" y2="96" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="146" cy="60" r="5" fill="#e2e8f0" />
          <Arrow x1={122} y1={112} x2={94} y2={108} color="#fbbf24" />
          <Pill x={64} y={156} w={192} label="tutup dengan foil, lubangi 1–2 mm" color="#fbbf24" />
        </>
      )}
      {stage === 2 && (
        <>
          {box()}
          {[
            [98, 60, -20],
            [238, 60, 20],
            [98, 136, 20],
            [238, 136, -20],
          ].map(([x, y, r]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="16" height="6" rx="2" fill="#fde68a" transform={`rotate(${r} ${x + 8} ${y + 3})`} />
          ))}
          <Arrow x1={276} y1={96} x2={248} y2={96} color="#fbbf24" />
          <Txt x={286} y={126} fill="#fde68a" size={10}>
            layar
          </Txt>
          <Txt x={286} y={140} fill="#fde68a" size={10}>
            kertas tipis
          </Txt>
          <Pill x={82} y={20} w={156} label="rekatkan hingga rapat" color="#fbbf24" />
        </>
      )}
      {stage === 3 && (
        <>
          {candle(50)}
          {box()}
          <line x1="58" y1="156" x2="92" y2="156" stroke="#fbbf24" strokeWidth="2" />
          <line x1="58" y1="150" x2="58" y2="162" stroke="#fbbf24" strokeWidth="2" />
          <line x1="92" y1="150" x2="92" y2="162" stroke="#fbbf24" strokeWidth="2" />
          <Txt x={146} y={162} fill="#fde68a" size={11}>
            s = 50 cm
          </Txt>
          <Pill x={96} y={20} w={128} label="ruangan agak gelap" color="#67e8f9" />
        </>
      )}
      {stage === 4 && (
        <>
          <rect x="112" y="34" width="128" height="102" rx="10" fill="#fff7ed" />
          {flame(176, 88, 1.3, 180)}
          <DoubleArrow x1={216} y1={62} x2={216} y2={112} color="#b45309" width={2} />
          <Txt x={228} y={92} fill="#7c2d12" size={12}>
            h′
          </Txt>
          <Txt x={176} y={124} fill="#9a3412" size={10.5}>
            bayangan terbalik
          </Txt>
          <Pill x={84} y={152} w={152} label="nyata dan terbalik" color="#fbbf24" />
        </>
      )}
      {stage === 5 && (
        <>
          <g transform="translate(18 -14)">
            {candle(58)}
            {box(112)}
            <line x1="58" y1="88" x2="112" y2="102" stroke="#fbbf24" strokeWidth="2" />
            <line x1="58" y1="102" x2="112" y2="102" stroke="#fb923c" strokeWidth="1.8" opacity="0.8" />
            <line x1="112" y1="102" x2="258" y2="136" stroke="#fbbf24" strokeWidth="2" />
            <line x1="112" y1="102" x2="258" y2="68" stroke="#fb923c" strokeWidth="1.8" opacity="0.85" />
            {flame(270, 100, 0.95, 180)}
          </g>
          <Pill x={46} y={156} w={106} label="benda didekatkan" color="#fbbf24" />
          <Pill x={166} y={156} w={116} label="bayangan membesar" color="#fb923c" />
        </>
      )}
      {stage === 6 && (
        <>
          <rect x="30" y="46" width="122" height="96" rx="10" fill="#ffffff" fillOpacity="0.06" stroke="#34d399" strokeOpacity="0.6" strokeWidth="2" />
          <circle cx="46" cy="94" r="2.5" fill="#fef3c7" />
          {flame(112, 92, 0.62, 180)}
          <Txt x={91} y={132} fill="#6ee7b7" size={10.5}>
            lubang kecil → tajam
          </Txt>
          <Check x={134} y={60} color="#34d399" scale={0.9} />
          <rect x="168" y="46" width="122" height="96" rx="10" fill="#ffffff" fillOpacity="0.06" stroke="#fb7185" strokeOpacity="0.6" strokeWidth="2" />
          <circle cx="186" cy="94" r="11" fill="#1c1917" stroke="#fde68a" strokeWidth="1.5" />
          <circle cx="230" cy="90" r="24" fill="#fb923c" opacity="0.35" />
          <circle cx="230" cy="90" r="15" fill="#fdba74" opacity="0.45" />
          <Txt x={229} y={132} fill="#fda4af" size={10.5}>
            lubang besar → kabur
          </Txt>
          <Cross x={272} y={60} color="#fb7185" scale={0.9} />
          <Pill x={70} y={156} w={180} label="lubang kecil lebih tajam" color="#fbbf24" />
        </>
      )}
    </>
  );
};

export const pelangiScene: SceneFn = (stage, uid) => {
  const p = PALETTES.optika;
  const colors = ["#f87171", "#fb923c", "#fde047", "#4ade80", "#38bdf8", "#a78bfa"];
  const basin = (
    <>
      <path d="M58 106 L222 106 L208 152 L72 152 Z" fill="#ffffff" fillOpacity="0.06" stroke="#fde68a" strokeOpacity="0.55" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M64 114 L216 114 L206 148 L74 148 Z" fill="#38bdf8" fillOpacity="0.3" />
      <line x1="64" y1="114" x2="216" y2="114" stroke="#bae6fd" strokeWidth="2" />
    </>
  );
  const mirror = (
    <g>
      <line x1="116" y1="144" x2="170" y2="118" stroke="#cbd5e1" strokeWidth="9" strokeLinecap="round" />
      <line x1="120" y1="140" x2="166" y2="120" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </g>
  );
  const fan = (
    <>
      {colors.map((color, i) => (
        <line key={color} x1="162" y1="126" x2={276 + i * 4} y2={50 + i * 13} stroke={color} strokeWidth="2.6" strokeLinecap="round" opacity="0.95" />
      ))}
    </>
  );
  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 6) && (
        <>
          <circle cx="26" cy="24" r="14" fill="#fde047" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1={26 + Math.cos((deg * Math.PI) / 180) * 18}
              y1={24 + Math.sin((deg * Math.PI) / 180) * 18}
              x2={26 + Math.cos((deg * Math.PI) / 180) * 23}
              y2={24 + Math.sin((deg * Math.PI) / 180) * 23}
              stroke="#fde047"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
          ))}
          <line x1="54" y1="36" x2="132" y2="112" stroke="#fef3c7" strokeWidth="3.5" />
          {basin}
          {mirror}
          {fan}
          <rect x="266" y="28" width="40" height="106" rx="5" fill="#fffdf5" transform="rotate(6 286 81)" />
          <Pill x={106} y={10} w={122} label="dispersi cahaya" color="#fbbf24" />
          <Txt x={160} y={170} fill="#fde68a" size={10}>
            air + cermin menguraikan cahaya putih
          </Txt>
        </>
      )}
      {stage === 1 && (
        <>
          {basin}
          <Txt x={160} y={132} fill="#e0f2fe" size={11}>
            air 2/3 tinggi baskom
          </Txt>
          <Pill x={70} y={20} w={180} label="wadah lebar & air tenang" color="#67e8f9" />
        </>
      )}
      {stage === 2 && (
        <>
          {basin}
          {mirror}
          <Arrow x1={104} y1={102} x2={116} y2={122} color="#fbbf24" />
          <Arrow x1={198} y1={98} x2={182} y2={112} color="#fbbf24" />
          <Pill x={66} y={20} w={188} label="cermin miring, tercelup air" color="#fbbf24" />
        </>
      )}
      {stage === 3 && (
        <>
          {basin}
          {mirror}
          <line x1="30" y1="22" x2="148" y2="114" stroke="#fef3c7" strokeWidth="3.5" />
          <line x1="148" y1="114" x2="166" y2="124" stroke="#fef3c7" strokeWidth="3" />
          <line x1="166" y1="124" x2="246" y2="66" stroke="#fef3c7" strokeWidth="3" />
          <Arrow x1={222} y1={80} x2={246} y2={64} color="#fef3c7" width={2} />
          <Pill x={64} y={156} w={192} label="dibiaskan air lalu dipantulkan" color="#fbbf24" />
        </>
      )}
      {stage === 4 && (
        <>
          <line x1="30" y1="22" x2="148" y2="114" stroke="#fef3c7" strokeWidth="3.5" />
          {basin}
          {mirror}
          <line x1="166" y1="124" x2="252" y2="58" stroke="#fef3c7" strokeWidth="2.5" />
          <rect x="238" y="34" width="62" height="88" rx="5" fill="#fffdf5" />
          {colors.map((color, i) => (
            <rect key={color} x={246 + i * 8} y="46" width="4" height="62" rx="2" fill={color} />
          ))}
          <Pill x={64} y={156} w={192} label="tangkap di kertas putih" color="#fbbf24" />
        </>
      )}
      {stage === 5 && (
        <>
          <rect x="28" y="44" width="264" height="98" rx="12" fill="#fffdf5" />
          {colors.map((color, i) => (
            <g key={color}>
              <rect x={50 + i * 38} y={58 + (i === 0 || i === 5 ? 3 : 0)} width="30" height="52" rx="5" fill={color} />
              <text x={65 + i * 38} y={128} fill="#7c2d12" fontSize="9.5" fontWeight="700" fontFamily="var(--font-sans), sans-serif" textAnchor="middle">
                {["Me", "Ji", "Ku", "Hi", "Bi", "Un"][i]}
              </text>
            </g>
          ))}
          <Txt x={236} y={22} fill="#fde68a" size={10.5}>
            pembelokan makin besar →
          </Txt>
          <Txt x={58} y={162} fill="#a7f3d0" size={10}>
            merah (λ panjang)
          </Txt>
          <Txt x={262} y={162} fill="#c4b5fd" size={10}>
            ungu (λ pendek)
          </Txt>
        </>
      )}
      {stage === 6 && (
        <>
          {colors.map((color, i) => (
            <path
              key={color}
              d={`M ${46 + i * 10} 150 A ${116 - i * 10} ${116 - i * 10} 0 0 1 ${276 - i * 10} 150`}
              fill="none"
              stroke={color}
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.9"
            />
          ))}
          <circle cx="278" cy="36" r="13" fill="#fde047" />
          <path d="M64 156 Q 160 172 256 156" fill="none" stroke="#fde68a" strokeOpacity="0.5" strokeWidth="2" />
          <Pill x={58} y={12} w={204} label="pembiasan + pemantulan + dispersi" color="#fbbf24" />
        </>
      )}
    </>
  );
};
