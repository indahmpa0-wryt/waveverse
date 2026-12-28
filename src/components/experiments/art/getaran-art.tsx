import { Arrow, Backdrop, DoubleArrow, PALETTES, Pill, Txt, type SceneFn } from "./kit";

export const bandulScene: SceneFn = (stage, uid) => {
  const p = PALETTES.getaran;
  const gold = `url(#${uid}-gold)`;
  const bob = (x: number, y: number, r = 11, opacity = 1) => (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={r + 5} fill="#fbbf24" opacity="0.16" />
      <circle cx={x} cy={y} r={r} fill={gold} />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.28} fill="#ffffff" opacity="0.6" />
    </g>
  );
  const support = (
    <>
      <line x1="64" y1="32" x2="256" y2="32" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
      <path d="M78 28 l-8 -7 M98 28 l-8 -7 M118 28 l-8 -7 M138 28 l-8 -7 M238 28 l-8 -7 M258 28 l-8 -7" stroke="#94a3b8" strokeWidth="2" opacity="0.55" />
      <circle cx="160" cy="32" r="5" fill="#f8fafc" />
    </>
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      <defs>
        <radialGradient id={`${uid}-gold`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#f59e0b" />
        </radialGradient>
      </defs>

      {stage === 1 && (
        <>
          {support}
          <line x1="160" y1="34" x2="160" y2="122" stroke="#e0f2fe" strokeWidth="2" />
          {bob(160, 130)}
          <rect x="196" y="38" width="16" height="92" rx="3" fill="#e0f2fe" fillOpacity="0.1" stroke="#67e8f9" strokeOpacity="0.5" />
          {[46, 57, 68, 79, 90, 101, 112, 123].map((y, i) => (
            <line key={y} x1="196" y1={y} x2={i % 4 === 0 ? 208 : 203} y2={y} stroke="#67e8f9" strokeWidth="1.4" opacity="0.8" />
          ))}
          <DoubleArrow x1={180} y1={34} x2={180} y2={122} color="#67e8f9" />
          <Txt x={228} y={88} fill="#a5f3fc" size={12}>
            L = 20 cm
          </Txt>
          <Pill x={92} y={150} w={136} label="benang + koin diikat" />
        </>
      )}

      {stage === 2 && (
        <>
          <rect x="28" y="100" width="118" height="12" rx="3" fill="#64748b" />
          <rect x="40" y="112" width="8" height="46" fill="#475569" />
          <rect x="70" y="72" width="62" height="28" rx="4" fill="#a78bfa" />
          <rect x="78" y="80" width="46" height="4" rx="2" fill="#ede9fe" opacity="0.7" />
          <rect x="78" y="88" width="34" height="4" rx="2" fill="#ede9fe" opacity="0.5" />
          <rect x="98" y="66" width="136" height="7" rx="3" fill="#fbbf24" />
          <line x1="202" y1="73" x2="202" y2="140" stroke="#e0f2fe" strokeWidth="2" />
          {bob(202, 148, 9)}
          <Txt x={88} y={132} fill="#c4b5fd" size={10}>
            buku tebal
          </Txt>
          <Txt x={228} y={62} fill="#fde68a" size={10}>
            penggaris
          </Txt>
          <Pill x={60} y={154} w={150} label="titik gantung tidak bergeser" />
        </>
      )}

      {stage === 3 && (
        <>
          {support}
          <line x1="160" y1="34" x2="160" y2="126" stroke="#67e8f9" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.6" />
          <line x1="160" y1="34" x2="112" y2="120" stroke="#e0f2fe" strokeWidth="2" />
          {bob(112, 122)}
          <circle cx="160" cy="126" r="11" fill="none" stroke="#fbbf24" strokeOpacity="0.35" strokeDasharray="3 4" />
          <path d="M160 80 A 46 46 0 0 0 137 74" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <Txt x={146} y={64} fill="#fde68a" size={13}>
            θ
          </Txt>
          <Arrow x1={128} y1={144} x2={152} y2={140} color="#34d399" />
          <Pill x={62} y={154} w={116} label="θ ≤ 15°, lepas" color="#34d399" />
          <Pill x={186} y={112} w={94} label="tanpa dorongan" color="#67e8f9" />
        </>
      )}

      {stage === 4 && (
        <>
          {support}
          <line x1="160" y1="34" x2="110" y2="112" stroke="#e0f2fe" strokeWidth="2" />
          <line x1="160" y1="34" x2="160" y2="118" stroke="#67e8f9" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.6" />
          {bob(110, 114)}
          <circle cx="160" cy="122" r="11" fill="none" stroke="#fbbf24" strokeOpacity="0.3" strokeDasharray="3 4" />
          <g>
            <circle cx="252" cy="112" r="30" fill="#0f172a" fillOpacity="0.7" stroke="#67e8f9" strokeWidth="2.5" />
            <circle cx="252" cy="112" r="22" fill="none" stroke="#67e8f9" strokeOpacity="0.3" />
            <line x1="252" y1="84" x2="252" y2="90" stroke="#67e8f9" strokeWidth="2" />
            <line x1="283" y1="112" x2="277" y2="112" stroke="#67e8f9" strokeWidth="2" />
            <line x1="252" y1="140" x2="252" y2="134" stroke="#67e8f9" strokeWidth="2" />
            <line x1="221" y1="112" x2="227" y2="112" stroke="#67e8f9" strokeWidth="2" />
            <line x1="252" y1="112" x2="266" y2="96" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="252" cy="112" r="3" fill="#fde68a" />
            <Txt x={252} y={155} fill="#a5f3fc" size={10}>
              10 ayunan
            </Txt>
          </g>
          <Pill x={44} y={152} w={104} label="T = t / 10" color="#fbbf24" />
        </>
      )}

      {stage === 5 && (
        <>
          {support}
          {[
            { x: 92, len: 44, c: "#67e8f9" },
            { x: 132, len: 66, c: "#a78bfa" },
            { x: 172, len: 88, c: "#fbbf24" },
            { x: 212, len: 110, c: "#34d399" },
          ].map((item) => (
            <g key={item.x}>
              <line x1={item.x} y1="34" x2={item.x} y2={34 + item.len} stroke="#e0f2fe" strokeWidth="1.8" />
              <circle cx={item.x} cy={34 + item.len + 7} r="8" fill={item.c} />
              <circle cx={item.x - 2.5} cy={34 + item.len + 4} r="2.2" fill="#ffffff" opacity="0.55" />
              <line x1={item.x - 7} y1="34" x2={item.x + 7} y2="34" stroke={item.c} strokeWidth="2" opacity="0.7" />
            </g>
          ))}
          <Pill x={58} y={154} w={204} label="20 → 40 → 60 → 80 cm" color="#fbbf24" />
          <Arrow x1={96} y1={148} x2={214} y2={148} color="#a78bfa" />
        </>
      )}

      {(stage === 0 || stage > 5) && (
        <>
          {support}
          <line x1="160" y1="34" x2="160" y2="124" stroke="#67e8f9" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.55" />
          <circle cx="212" cy="122" r="11" fill="none" stroke="#fbbf24" strokeOpacity="0.35" strokeDasharray="3 4" />
          <path d="M188 112 A 62 62 0 0 0 196 84" fill="none" stroke="#fbbf24" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 4" />
          <line x1="160" y1="34" x2="108" y2="122" stroke="#e0f2fe" strokeWidth="2.2" />
          {bob(108, 124, 12)}
          <path d="M160 80 A 46 46 0 0 0 137 74" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <Txt x={145} y={64} fill="#fde68a" size={14}>
            θ
          </Txt>
          <Arrow x1={132} y1={146} x2={154} y2={142} color="#34d399" />
          <Pill x={90} y={152} w={140} label="T = 2π √(L / g)" color="#fbbf24" />
        </>
      )}
    </>
  );
};

export const taliScene: SceneFn = (stage, uid) => {
  const p = PALETTES.getaran;
  const wave2 = "M40 96 Q 70 46 100 96 Q 130 146 160 96 Q 190 46 220 96 Q 250 146 280 96";
  const wave3 = "M40 92 Q 80 44 120 92 Q 160 140 200 92 Q 240 44 280 92";
  const handle = (
    <>
      <rect x="272" y="42" width="22" height="104" rx="7" fill="#334155" />
      <rect x="266" y="42" width="10" height="104" rx="4" fill="#475569" />
      <circle cx="287" cy="94" r="4" fill="#cbd5e1" />
    </>
  );
  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 6) && (
        <>
          {handle}
          <path d={wave2} fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
          <circle cx="28" cy="96" r="11" fill="#fbbf24" />
          <Arrow x1={30} y1={58} x2={30} y2={80} color="#fde68a" width={2.5} />
          <Arrow x1={30} y1={116} x2={30} y2={134} color="#fde68a" width={2.5} />
          <DoubleArrow x1={100} y1={40} x2={220} y2={40} color="#fbbf24" />
          <line x1="100" y1="46" x2="100" y2="32" stroke="#fbbf24" strokeOpacity="0.5" />
          <line x1="220" y1="46" x2="220" y2="32" stroke="#fbbf24" strokeOpacity="0.5" />
          <Txt x={160} y={58} fill="#fde68a" size={13}>
            λ
          </Txt>
          <Arrow x1={64} y1={150} x2={236} y2={150} color="#a78bfa" />
          <Txt x={100} y={166} fill="#c4b5fd" size={10}>
            arah rambat
          </Txt>
          <Pill x={214} y={28} w={62} label="v = λf" color="#fbbf24" />
        </>
      )}
      {stage === 1 && (
        <>
          {handle}
          <line x1="34" y1="96" x2="272" y2="96" stroke="#67e8f9" strokeWidth="3" />
          <line x1="28" y1="82" x2="28" y2="110" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
          <rect x="44" y="118" width="216" height="12" rx="3" fill="#fbbf24" fillOpacity="0.18" stroke="#fbbf24" strokeOpacity="0.6" />
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={i} x1={44 + i * 21.6} y1="118" x2={44 + i * 21.6} y2={i % 5 === 0 ? 130 : 125} stroke="#fbbf24" strokeWidth="1.4" />
          ))}
          <Txt x={152} y={148} fill="#fde68a" size={12}>
            L = 2,00 m
          </Txt>
          <Pill x={78} y={26} w={164} label="ikat di pegangan pintu" color="#67e8f9" />
        </>
      )}
      {stage === 2 && (
        <>
          <path d={wave2} fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
          {[62, 98, 134, 166, 202, 238].map((x, i) => (
            <rect key={x} x={x} y={i % 2 === 0 ? 62 : 104} width="8" height="16" rx="2" fill={i % 3 === 0 ? "#fbbf24" : "#f472b6"} transform={`rotate(${i % 2 === 0 ? 28 : -28} ${x + 4} ${i % 2 === 0 ? 70 : 112})`} />
          ))}
          <circle cx="28" cy="96" r="11" fill="#fbbf24" />
          <Pill x={70} y={148} w={180} label="tandai titik pada tali" color="#f472b6" />
        </>
      )}
      {stage === 3 && (
        <>
          <path d="M40 96 Q 100 34 160 96 Q 220 158 280 96" fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
          <circle cx="28" cy="96" r="11" fill="#fbbf24" />
          <DoubleArrow x1={28} y1={60} x2={28} y2={132} color="#fde68a" />
          <circle cx="100" cy="65" r="10" fill="none" stroke="#67e8f9" strokeOpacity="0.35" strokeDasharray="3 4" />
          <circle cx="220" cy="127" r="10" fill="none" stroke="#67e8f9" strokeOpacity="0.35" strokeDasharray="3 4" />
          <Pill x={104} y={150} w={112} label="n = 2 loop" color="#fbbf24" />
        </>
      )}
      {stage === 4 && (
        <>
          <path d={wave3} fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
          {[80, 160, 240].map((x, i) => (
            <Txt key={x} x={x} y={i % 2 === 0 ? 56 : 142} fill="#a5f3fc" size={10}>
              {i + 1}
            </Txt>
          ))}
          <line x1="40" y1="128" x2="40" y2="138" stroke="#fbbf24" strokeWidth="2" />
          <line x1="120" y1="128" x2="120" y2="138" stroke="#fbbf24" strokeWidth="2" />
          <DoubleArrow x1={40} y1={134} x2={120} y2={134} color="#fbbf24" />
          <Pill x={76} y={150} w={168} label="λ = 2L / n" color="#fbbf24" />
        </>
      )}
      {stage === 5 && (
        <>
          <path d="M70 70 Q 122 28 174 70 Q 226 112 278 70" fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
          <circle cx="58" cy="70" r="10" fill="#fbbf24" />
          <DoubleArrow x1={58} y1={38} x2={58} y2={58} color="#fde68a" />
          <g>
            <circle cx="96" cy="132" r="30" fill="#0f172a" fillOpacity="0.75" stroke="#67e8f9" strokeWidth="2.5" />
            <circle cx="96" cy="132" r="22" fill="none" stroke="#67e8f9" strokeOpacity="0.3" />
            <line x1="96" y1="132" x2="110" y2="116" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="96" cy="132" r="3" fill="#fde68a" />
            <Txt x={96} y={156} fill="#a5f3fc" size={9}>
              10 getaran
            </Txt>
          </g>
          <Pill x={150} y={118} w={130} label="f = 10 / t" color="#fbbf24" />
          <Txt x={215} y={152} fill="#a5f3fc" size={9}>
            v = λ × f
          </Txt>
        </>
      )}
      {stage === 6 && (
        <>
          <rect x="14" y="34" width="140" height="106" rx="12" fill="#ffffff" fillOpacity="0.05" stroke="#60a5fa" strokeOpacity="0.4" />
          <Txt x={84} y={52} fill="#93c5fd" size={11} weight={700}>
            longgar
          </Txt>
          <path d="M28 86 Q 46 62 64 86 Q 82 110 100 86 Q 122 66 140 84" fill="none" stroke="#67e8f9" strokeWidth="3.5" strokeLinecap="round" />
          <Txt x={84} y={122} fill="#bfdbfe" size={9.5}>
            v kecil
          </Txt>
          <rect x="166" y="34" width="140" height="106" rx="12" fill="#ffffff" fillOpacity="0.05" stroke="#fbbf24" strokeOpacity="0.45" />
          <Txt x={236} y={52} fill="#fde68a" size={11} weight={700}>
            lebih kencang
          </Txt>
          <path d="M180 86 Q 196 60 212 86 Q 228 112 244 86 Q 260 60 276 86 Q 286 100 296 88" fill="none" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
          <Txt x={236} y={122} fill="#fde68a" size={9.5}>
            v lebih besar
          </Txt>
          <Pill x={46} y={154} w={228} label="tegangan tali naik → v = λf makin besar" color="#fbbf24" />
        </>
      )}
    </>
  );
};

export const resonansiBandulScene: SceneFn = (stage, uid) => {
  const p = PALETTES.getaran;
  const positions = [70, 106, 142, 178, 214, 250];
  const lengths = [72, 36, 72, 104, 54, 104];
  const letters = ["A", "B", "C", "D", "E", "F"];
  const colors = ["#fbbf24", "#94a3b8", "#22d3ee", "#fb7185", "#94a3b8", "#67e8f9"];

  const pendulum = (
    index: number,
    dx = 0,
    highlight = false,
    boost = 0,
  ) => {
    const ax = positions[index];
    const len = lengths[index];
    const bx = ax + dx;
    const by = 44 + Math.sqrt(Math.max(len * len - dx * dx, 0));
    return (
      <g key={letters[index]}>
        {highlight && (
          <>
            <circle cx={bx} cy={by} r={24 + boost} fill={colors[index]} opacity="0.14" />
            <circle cx={bx} cy={by} r={16 + boost} fill="none" stroke={colors[index]} strokeOpacity="0.45" strokeDasharray="3 4" />
          </>
        )}
        <line x1={ax} y1="44" x2={bx} y2={by} stroke={highlight ? "#e0f2fe" : "#cbd5e1"} strokeOpacity={highlight ? 0.95 : 0.55} strokeWidth="1.8" />
        <circle cx={bx} cy={by + 7} r="8.5" fill={colors[index]} opacity={highlight ? 1 : 0.75} />
        <circle cx={bx - 2.5} cy={by + 4} r="2.3" fill="#ffffff" opacity="0.55" />
        {stage !== 4 && stage !== 5 && (
          <Txt x={ax} y={Math.min(by + 28, 156)} fill={colors[index]} size={10}>
            {letters[index]}
          </Txt>
        )}
      </g>
    );
  };

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 6) && (
        <>
          <line x1="40" y1="44" x2="280" y2="44" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5].map((i) =>
            i === 0 ? pendulum(i, -20, true, 2) : i === 2 ? pendulum(i, 26, true, 6) : pendulum(i, 0),
          )}
          <line x1="70" y1="44" x2="70" y2="116" stroke="#fbbf24" strokeOpacity="0.35" strokeDasharray="3 4" />
          <DoubleArrow x1={38} y1={78} x2={62} y2={84} color="#fbbf24" />
          <Pill x={72} y={154} w={176} label="resonansi: L sama, f sama" color="#67e8f9" />
        </>
      )}
      {stage === 1 && (
        <>
          <rect x="24" y="30" width="12" height="130" rx="5" fill="#475569" />
          <rect x="280" y="30" width="12" height="130" rx="5" fill="#475569" />
          <line x1="36" y1="44" x2="280" y2="44" stroke="#e0f2fe" strokeWidth="3" />
          <DoubleArrow x1={96} y1={48} x2={220} y2={48} color="#67e8f9" />
          <Txt x={158} y={72} fill="#a5f3fc" size={11}>
            tali kencang &amp; lurus
          </Txt>
          <Pill x={80} y={124} w={160} label="dua titik pengikat kokoh" color="#fbbf24" />
        </>
      )}
      {(stage === 2 || stage === 3) && (
        <>
          <line x1="40" y1="44" x2="280" y2="44" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
          {positions.map((_, i) => pendulum(i, 0))}
          <Pill
            x={stage === 2 ? 62 : 104}
            y={156}
            w={stage === 2 ? 196 : 112}
            label={stage === 2 ? "A–F dengan L berbeda" : "semua diam dulu"}
            color="#67e8f9"
          />
        </>
      )}
      {stage === 4 && (
        <>
          <line x1="40" y1="44" x2="280" y2="44" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
          {[1, 3, 4, 5].map((i) => pendulum(i, i === 3 ? 4 : i === 5 ? -4 : 0))}
          {pendulum(0, -24, true, 2)}
          {pendulum(2, 28, true, 8)}
          <Arrow x1={34} y1={72} x2={52} y2={78} color="#fbbf24" />
          <Arrow x1={196} y1={76} x2={178} y2={82} color="#22d3ee" />
          <Pill x={56} y={156} w={208} label="A beresonansi dengan C (40 cm)" color="#22d3ee" />
        </>
      )}
      {stage === 5 && (
        <>
          <line x1="40" y1="44" x2="280" y2="44" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
          {[0, 1, 2, 4].map((i) => pendulum(i, i === 2 ? 3 : i === 0 ? -3 : 0))}
          {pendulum(3, -28, true, 3)}
          {pendulum(5, 28, true, 8)}
          <Pill x={56} y={156} w={208} label="D beresonansi dengan F (60 cm)" color="#67e8f9" />
        </>
      )}
      {stage === 6 && (
        <>
          <rect x="14" y="34" width="140" height="112" rx="12" fill="#ffffff" fillOpacity="0.05" stroke="#fbbf24" strokeOpacity="0.45" />
          <Txt x={84} y={50} fill="#fde68a" size={11} weight={700}>
            A → C (40 cm)
          </Txt>
          <line x1="38" y1="62" x2="130" y2="62" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="62" y1="62" x2="46" y2="105" stroke="#e0f2fe" strokeWidth="1.8" />
          <line x1="106" y1="62" x2="122" y2="105" stroke="#e0f2fe" strokeWidth="1.8" />
          <circle cx="46" cy="111" r="15" fill="#fbbf24" opacity="0.14" />
          <circle cx="122" cy="111" r="15" fill="#22d3ee" opacity="0.14" />
          <circle cx="46" cy="111" r="7.5" fill="#fbbf24" />
          <circle cx="122" cy="111" r="7.5" fill="#22d3ee" />
          <Txt x={84} y={136} fill="#a5f3fc" size={9.5}>
            L sama → beresonansi
          </Txt>
          <rect x="166" y="34" width="140" height="112" rx="12" fill="#ffffff" fillOpacity="0.05" stroke="#67e8f9" strokeOpacity="0.45" />
          <Txt x={236} y={50} fill="#67e8f9" size={11} weight={700}>
            D → F (60 cm)
          </Txt>
          <line x1="190" y1="62" x2="282" y2="62" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="214" y1="62" x2="196" y2="122" stroke="#e0f2fe" strokeWidth="1.8" />
          <line x1="258" y1="62" x2="276" y2="122" stroke="#e0f2fe" strokeWidth="1.8" />
          <circle cx="196" cy="128" r="14" fill="#fb7185" opacity="0.14" />
          <circle cx="276" cy="128" r="14" fill="#67e8f9" opacity="0.14" />
          <circle cx="196" cy="128" r="7" fill="#fb7185" />
          <circle cx="276" cy="128" r="7" fill="#67e8f9" />
          <Pill x={42} y={154} w={236} label="L sama → f sama → beresonansi" color="#67e8f9" />
        </>
      )}
    </>
  );
};
