import type { ReactNode } from "react";
import { Arrow, Backdrop, PALETTES, Pill, Txt, type SceneFn } from "./kit";

export const koinScene: SceneFn = (stage, uid) => {
  const p = PALETTES.newton;
  const gold = `url(#${uid}-gold)`;
  const glass = (cx: number, topY: number, bottomY: number, halfTop: number, fill = "#ffffff", stroke = "#a7f3d0") => {
    const halfBot = halfTop * 0.68;
    return (
      <g>
        <path
          d={`M${cx - halfTop} ${topY} L${cx + halfTop} ${topY} L${cx + halfBot} ${bottomY} L${cx - halfBot} ${bottomY} Z`}
          fill={fill}
          fillOpacity="0.07"
          stroke={stroke}
          strokeOpacity="0.6"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line x1={cx - halfTop} y1={topY} x2={cx + halfTop} y2={topY} stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      </g>
    );
  };
  const coin = (cx: number, cy: number, r = 9) => (
    <g>
      <circle cx={cx} cy={cy} r={r + 4} fill="#fbbf24" opacity="0.16" />
      <circle cx={cx} cy={cy} r={r} fill={gold} />
      <circle cx={cx} cy={cy} r={r * 0.62} fill="none" stroke="#92400e" strokeOpacity="0.45" strokeWidth="1.4" />
      <circle cx={cx - r * 0.3} cy={cy - r * 0.35} r={r * 0.25} fill="#ffffff" opacity="0.6" />
    </g>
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

      {(stage === 0 || stage > 5) && (
        <>
          {glass(138, 80, 156, 32)}
          <line x1="138" y1="36" x2="138" y2="52" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 4" />
          {coin(138, 64)}
          <g transform="rotate(14 240 68)">
            <rect x="204" y="64" width="80" height="7" rx="3.5" fill="#fbbf24" />
          </g>
          <path d="M190 56 L206 56 M186 66 L206 66 M190 76 L206 76" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          <path d="M112 74 l6 6 M164 74 l-6 6 M120 68 l4 4 M156 68 l-4 4" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
          <Pill x={52} y={156} w={216} label="kartu melesat → koin tetap" color="#fbbf24" />
        </>
      )}
      {stage === 1 && (
        <>
          {glass(160, 78, 154, 34)}
          <rect x="118" y="69" width="84" height="7" rx="3.5" fill="#fbbf24" />
          {coin(160, 54, 10)}
          <path d="M104 62 l-6 -4 M216 62 l6 -4" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" />
          <Pill x={78} y={158} w={164} label="gelas, kartu, dan koin" color="#6ee7b7" />
        </>
      )}
      {stage === 2 && (
        <>
          {glass(160, 92, 166, 44)}
          <rect x="108" y="84" width="104" height="8" rx="4" fill="#fbbf24" />
          {coin(160, 66, 12)}
          <Arrow x1={160} y1={38} x2={160} y2={52} color="#fde68a" />
          <Txt x={282} y={66} fill="#a7f3d0" size={10} anchor="end">
            di tengah mulut gelas
          </Txt>
          <Pill x={70} y={18} w={180} label="letakkan koin dengan hati-hati" color="#6ee7b7" />
        </>
      )}
      {stage === 3 && (
        <>
          {glass(136, 80, 156, 32)}
          {coin(136, 66)}
          <g transform="rotate(12 236 68)">
            <rect x="202" y="64" width="80" height="7" rx="3.5" fill="#fbbf24" />
          </g>
          <path d="M188 54 L202 54 M184 64 L202 64 M188 74 L202 74" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
          <rect x="232" y="40" width="48" height="18" rx="9" fill="#fbcfe8" />
          <rect x="262" y="44" width="12" height="10" rx="5" fill="#fdf2f8" />
          <Pill x={30} y={158} w={260} label="hentakan cepat → koin tetap di tempat" color="#34d399" />
        </>
      )}
      {stage === 4 && (
        <>
          {glass(126, 80, 156, 32)}
          <rect x="150" y="70" width="98" height="7" rx="3.5" fill="#fbbf24" />
          {coin(190, 58, 9)}
          <Arrow x1={86} y1={52} x2={140} y2={52} color="#fb7185" />
          <Txt x={100} y={44} fill="#fda4af" size={10}>
            lambat
          </Txt>
          <Pill x={40} y={158} w={240} label="tarikan lambat → koin ikut bergeser" color="#fb7185" />
        </>
      )}
      {stage === 5 && (
        <>
          {glass(160, 88, 160, 36)}
          <rect x="112" y="81" width="96" height="7" rx="3.5" fill="#fbbf24" />
          {coin(160, 68, 10)}
          {coin(160, 52, 10)}
          {coin(160, 36, 10)}
          <Pill x={44} y={160} w={232} label="3 koin: kelembaman lebih besar" color="#34d399" />
        </>
      )}
    </>
  );
};

export const mobilScene: SceneFn = (stage, uid) => {
  const p = PALETTES.newton;
  const setup = (extra?: ReactNode) => (
    <g>
      <rect x="26" y="110" width="200" height="10" rx="3" fill="#64748b" />
      <rect x="42" y="120" width="8" height="42" fill="#475569" />
      <rect x="202" y="120" width="8" height="42" fill="#475569" />
      <rect x="228" y="108" width="5" height="54" rx="2" fill="#475569" />
      <circle cx="232" cy="102" r="11" fill="#0f172a" stroke="#a7f3d0" strokeWidth="2" />
      <circle cx="232" cy="102" r="3" fill="#a7f3d0" />
      <line x1="128" y1="96" x2="232" y2="91" stroke="#e2e8f0" strokeWidth="2" />
      <line x1="232" y1="113" x2="232" y2="122" stroke="#e2e8f0" strokeWidth="2" />
      <rect x="220" y="122" width="24" height="24" rx="4" fill="#fbbf24" />
      <line x1="224" y1="128" x2="240" y2="128" stroke="#92400e" strokeOpacity="0.4" strokeWidth="1.5" />
      <g>
        <rect x="76" y="90" width="54" height="13" rx="6" fill="#34d399" />
        <path d="M88 90 L96 78 L114 78 L120 90 Z" fill="#6ee7b7" />
        <rect x="97" y="81" width="14" height="7" rx="2" fill="#0f172a" opacity="0.45" />
        <circle cx="90" cy="105" r="8" fill="#0f172a" stroke="#a7f3d0" strokeWidth="2" />
        <circle cx="118" cy="105" r="8" fill="#0f172a" stroke="#a7f3d0" strokeWidth="2" />
        <circle cx="90" cy="105" r="2.5" fill="#a7f3d0" />
        <circle cx="118" cy="105" r="2.5" fill="#a7f3d0" />
      </g>
      {extra}
    </g>
  );
  const stopwatch = (cx: number, cy: number, r = 22) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#0f172a" fillOpacity="0.8" stroke="#67e8f9" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r={r * 0.72} fill="none" stroke="#67e8f9" strokeOpacity="0.3" />
      <line x1={cx} y1={cy} x2={cx + r * 0.45} y2={cy - r * 0.42} stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="2.5" fill="#fde68a" />
    </g>
  );

  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 6) && (
        <>
          {setup()}
          <path d="M54 86 L70 86 M50 96 L68 96 M54 106 L70 106" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          <Arrow x1={132} y1={86} x2={176} y2={86} color="#fbbf24" />
          <Txt x={154} y={78} fill="#fde68a" size={13}>
            F
          </Txt>
          <Arrow x1={68} y1={62} x2={98} y2={62} color="#6ee7b7" />
          <Txt x={108} y={66} fill="#a7f3d0" size={11}>
            a
          </Txt>
          <Pill x={28} y={20} w={100} label="F = m × a" color="#fbbf24" />
        </>
      )}
      {stage === 1 && (
        <>
          {setup()}
          <line x1="76" y1="128" x2="206" y2="128" stroke="#fbbf24" strokeWidth="2" />
          {[76, 108, 142, 174, 206].map((x) => (
            <line key={x} x1={x} y1="124" x2={x} y2="132" stroke="#fbbf24" strokeWidth="2" />
          ))}
          <Txt x={140} y={146} fill="#fde68a" size={11}>
            s = 0,80 m
          </Txt>
          <Pill x={54} y={20} w={212} label="katrol di tepi meja, tali mendatar" color="#6ee7b7" />
        </>
      )}
      {stage === 2 && (
        <>
          <rect x="86" y="128" width="148" height="16" rx="6" fill="#475569" />
          <rect x="124" y="84" width="72" height="36" rx="8" fill="#0f172a" stroke="#6ee7b7" strokeWidth="2" />
          <Txt x={160} y={107} fill="#6ee7b7" size={14}>
            0,20 kg
          </Txt>
          <g>
            <rect x="136" y="64" width="48" height="11" rx="5" fill="#34d399" />
            <path d="M146 64 L152 55 L170 55 L175 64 Z" fill="#6ee7b7" />
            <circle cx="148" cy="76" r="6" fill="#0f172a" stroke="#a7f3d0" strokeWidth="2" />
            <circle cx="172" cy="76" r="6" fill="#0f172a" stroke="#a7f3d0" strokeWidth="2" />
          </g>
          <Pill x={90} y={20} w={140} label="timbang massa mobil" color="#fbbf24" />
        </>
      )}
      {stage === 3 && (
        <>
          {setup()}
          <path d="M52 86 L68 86 M48 96 L66 96 M52 106 L68 106" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          {stopwatch(58, 50, 20)}
          <Pill x={226} y={70} w={82} label="beban 50 g" color="#fbbf24" />
          <Pill x={62} y={160} w={196} label="catat waktu tempuh 3 kali" color="#6ee7b7" />
        </>
      )}
      {stage === 4 && (
        <>
          {[92, 160, 228].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="44" x2={x} y2={90} stroke="#e2e8f0" strokeWidth="2" />
              <rect x={x - 15} y="90" width="30" height={26 + i * 5} rx="5" fill="#fbbf24" />
              <line x1={x - 10} y1={102} x2={x + 10} y2={102} stroke="#92400e" strokeOpacity="0.4" strokeWidth="1.5" />
              <Txt x={x} y={140 + i * 2} fill="#fde68a" size={11}>
                {`${(i + 1) * 50} g`}
              </Txt>
            </g>
          ))}
          <Arrow x1={86} y1={152} x2={234} y2={152} color="#34d399" />
          <Pill x={96} y={16} w={128} label="gaya diperbesar" color="#34d399" />
        </>
      )}
      {stage === 5 && (
        <>
          {setup(
            <g>
              <rect x="96" y="62" width="36" height="16" rx="4" fill="#fbbf24" />
              <Txt x={114} y={54} fill="#fde68a" size={9}>
                +100 g
              </Txt>
            </g>,
          )}
          <Pill x={62} y={160} w={200} label="massa total bertambah" color="#34d399" />
        </>
      )}
      {stage === 6 && (
        <>
          <Arrow x1={72} y1={146} x2={290} y2={146} color="#cbd5e1" width={2.5} />
          <Arrow x1={72} y1={146} x2={72} y2={34} color="#cbd5e1" width={2.5} />
          <Txt x={270} y={164} fill="#cbd5e1" size={11}>
            F
          </Txt>
          <Txt x={58} y={42} fill="#cbd5e1" size={11}>
            a
          </Txt>
          {[110, 148, 186, 224].map((x) => (
            <line key={x} x1={x} y1="146" x2={x} y2="150" stroke="#94a3b8" strokeWidth="1.5" />
          ))}
          <line x1="72" y1="146" x2="234" y2="56" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="72" y1="146" x2="234" y2="56" stroke="#6ee7b7" strokeWidth="10" strokeOpacity="0.12" strokeLinecap="round" />
          {[
            [106, 127],
            [152, 102],
            [200, 75],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="4.5" fill="#fde68a" stroke="#0f172a" strokeWidth="1.5" />
          ))}
          <Pill x={72} y={16} w={128} label="a sebanding dengan F" color="#34d399" />
          <Txt x={258} y={80} fill="#a7f3d0" size={10}>
            gradien = 1/m
          </Txt>
        </>
      )}
    </>
  );
};

export const gesekScene: SceneFn = (stage, uid) => {
  const p = PALETTES.newton;
  const wedge = (
    <>
      <polygon points="36,148 256,148 256,64" fill="#ffffff" fillOpacity="0.06" stroke="#a7f3d0" strokeOpacity="0.5" strokeWidth="2" strokeLinejoin="round" />
      <line x1="36" y1="148" x2="264" y2="148" stroke="#a7f3d0" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
  const block = (
    <g transform="translate(159 101) rotate(-21)">
      <rect x="-18" y="-22" width="36" height="22" rx="4" fill="#34d399" />
      <rect x="-18" y="-22" width="36" height="6" rx="3" fill="#6ee7b7" />
      <circle cx="0" cy="-11" r="2.5" fill="#064e3b" opacity="0.5" />
    </g>
  );
  return (
    <>
      <Backdrop uid={uid} {...p} />
      {(stage === 0 || stage > 6) && (
        <>
          {wedge}
          {block}
          <Arrow x1={159} y1={96} x2={159} y2={136} color="#fb7185" width={2.5} />
          <Txt x={172} y={128} fill="#fda4af" size={11}>
            w
          </Txt>
          <Arrow x1={156} y1={92} x2={138} y2={56} color="#67e8f9" width={2.5} />
          <Txt x={126} y={58} fill="#a5f3fc" size={11}>
            N
          </Txt>
          <Arrow x1={166} y1={88} x2={202} y2={74} color="#fbbf24" width={2.5} />
          <Txt x={212} y={72} fill="#fde68a" size={11}>
            f&#8347;
          </Txt>
          <path d="M76 148 A 40 40 0 0 0 73.4 133.7" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <Txt x={92} y={140} fill="#fde68a" size={12}>
            θ
          </Txt>
          <Pill x={38} y={18} w={104} label="μ&#8347; = tan θ" color="#fbbf24" />
        </>
      )}
      {stage === 1 && (
        <>
          <rect x="40" y="118" width="240" height="10" rx="4" fill="#94a3b8" />
          <rect x="38" y="128" width="10" height="34" rx="3" fill="#64748b" />
          <rect x="272" y="128" width="10" height="34" rx="3" fill="#64748b" />
          <rect x="108" y="96" width="36" height="22" rx="4" fill="#34d399" />
          <rect x="108" y="96" width="36" height="6" rx="3" fill="#6ee7b7" />
          <Arrow x1={62} y1={92} x2={62} y2={110} color="#fbbf24" width={2.5} />
          <Txt x={160} y={156} fill="#a7f3d0" size={10}>
            papan mendatar
          </Txt>
          <Pill x={58} y={22} w={164} label="mulai dari posisi datar" color="#6ee7b7" />
        </>
      )}
      {stage === 2 && (
        <>
          {wedge}
          {block}
          <path d="M88 148 A 52 52 0 0 0 84.6 129.4" fill="none" stroke="#fbbf24" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => {
            const a = ((i + 0.5) / 5) * 0.4;
            const r1 = 52;
            return (
              <line
                key={i}
                x1={36 + Math.cos(a) * r1}
                y1={148 - Math.sin(a) * r1}
                x2={36 + Math.cos(a) * (r1 + 5)}
                y2={148 - Math.sin(a) * (r1 + 5)}
                stroke="#fbbf24"
                strokeWidth="1.3"
                opacity="0.7"
              />
            );
          })}
          <Txt x={112} y={132} fill="#fde68a" size={14} weight={700}>
            31°
          </Txt>
          <Pill x={64} y={22} w={176} label="catat sudut saat mulai meluncur" color="#fbbf24" />
        </>
      )}
      {stage === 3 && (
        <>
          {wedge}
          {block}
          {["30°", "31°", "32°"].map((label, i) => (
            <Pill key={label} x={44 + i * 82} y={24} w={62} label={label} color={i === 1 ? "#fbbf24" : "#6ee7b7"} />
          ))}
          <Txt x={160} y={168} fill="#a7f3d0" size={10}>
            3 kali pengulangan, ambil rata-rata
          </Txt>
        </>
      )}
      {stage === 4 && (
        <>
          {wedge}
          <g transform="translate(159 101) rotate(-21)">
            <rect x="-18" y="-22" width="36" height="22" rx="4" fill="#34d399" />
            <rect x="-13" y="-37" width="26" height="15" rx="3" fill="#fbbf24" />
            <rect x="-18" y="-22" width="36" height="6" rx="3" fill="#6ee7b7" />
          </g>
          <Txt x={204} y={54} fill="#fde68a" size={10}>
            beban 50 g
          </Txt>
          <Arrow x1={196} y1={60} x2={174} y2={66} color="#fbbf24" />
          <Pill x={64} y={22} w={132} label="massa ditambah" color="#34d399" />
        </>
      )}
      {stage === 5 && (
        <>
          {[
            { x: 44, label: "Kain", value: "0,78", color: "#fda4af" },
            { x: 132, label: "Kayu", value: "0,60", color: "#6ee7b7" },
            { x: 220, label: "Plastik", value: "0,45", color: "#67e8f9" },
          ].map((item, idx) => (
            <g key={item.label}>
              <rect x={item.x} y="62" width="64" height="48" rx="9" fill="#ffffff" fillOpacity="0.07" stroke={item.color} strokeOpacity="0.55" strokeWidth="2" />
              {idx === 0 && (
                <path d={`M${item.x + 8} 76 l8 6 l-8 6 l8 6 l-8 6 M${item.x + 30} 76 l8 6 l-8 6 l8 6 l-8 6 M${item.x + 50} 76 l6 6 l-6 6 l6 6 l-6 6`} fill="none" stroke={item.color} strokeWidth="1.6" opacity="0.75" />
              )}
              {idx === 1 && (
                <path d={`M${item.x + 8} 74 h48 M${item.x + 8} 84 h48 M${item.x + 8} 94 h48 M${item.x + 8} 104 h48`} stroke={item.color} strokeWidth="1.6" opacity="0.55" />
              )}
              {idx === 2 && (
                <path d={`M${item.x + 12} 100 L${item.x + 46} 70 M${item.x + 26} 102 L${item.x + 54} 78`} stroke={item.color} strokeWidth="2.4" opacity="0.6" strokeLinecap="round" />
              )}
              <Txt x={item.x + 32} y={136} fill="#fde68a" size={17} weight={700}>
                {item.value}
              </Txt>
              <Txt x={item.x + 32} y={154} fill={item.color} size={10.5}>
                {item.label}
              </Txt>
            </g>
          ))}
          <Pill x={90} y={20} w={140} label="nilai μ&#8347; tiap permukaan" color="#6ee7b7" />
        </>
      )}
      {stage === 6 && (
        <>
          <rect x="36" y="40" width="248" height="96" rx="16" fill="#ffffff" fillOpacity="0.06" stroke="#a7f3d0" strokeOpacity="0.4" />
          <Txt x={160} y={84} fill="#fde68a" size={24} weight={700}>
            μ&#8347; = tan θ
          </Txt>
          <Txt x={160} y={112} fill="#a7f3d0" size={12}>
            31° → 0,60
          </Txt>
          <Pill x={58} y={152} w={204} label="sudut kritis → koefisien gesek" color="#6ee7b7" />
        </>
      )}
    </>
  );
};
