import type { ReactNode } from "react";

export const ART_FONT = "var(--font-sans), sans-serif";

export function Txt({
  x,
  y,
  children,
  fill = "#e2e8f0",
  size = 11,
  anchor = "middle",
  weight = 600,
  opacity = 1,
}: {
  x: number;
  y: number;
  children: ReactNode;
  fill?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontSize={size}
      fontWeight={weight}
      fontFamily={ART_FONT}
      textAnchor={anchor}
      opacity={opacity}
    >
      {children}
    </text>
  );
}

export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = "#fbbf24",
  width = 2,
  dash,
  head = 7,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dash?: string;
  head?: number;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const a1 = angle + Math.PI - 0.45;
  const a2 = angle + Math.PI + 0.45;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dash}
      />
      <polygon
        points={`${x2},${y2} ${x2 + head * Math.cos(a1)},${y2 + head * Math.sin(a1)} ${x2 + head * Math.cos(a2)},${y2 + head * Math.sin(a2)}`}
        fill={color}
      />
    </g>
  );
}

export function DoubleArrow({
  x1,
  y1,
  x2,
  y2,
  color = "#fbbf24",
  width = 2,
  dash,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dash?: string;
}) {
  return (
    <g>
      <Arrow
        x1={(x1 + x2) / 2}
        y1={(y1 + y2) / 2}
        x2={x1}
        y2={y1}
        color={color}
        width={width}
        dash={dash}
      />
      <Arrow
        x1={(x1 + x2) / 2}
        y1={(y1 + y2) / 2}
        x2={x2}
        y2={y2}
        color={color}
        width={width}
        dash={dash}
      />
    </g>
  );
}

export function Pill({
  x,
  y,
  w,
  label,
  color = "#67e8f9",
  h = 20,
  size = 10,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  color?: string;
  h?: number;
  size?: number;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={h / 2}
        fill="#06101f"
        fillOpacity={0.72}
        stroke={color}
        strokeOpacity={0.5}
        strokeWidth={1}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + size * 0.36}
        fill={color}
        fontSize={size}
        fontWeight={700}
        fontFamily={ART_FONT}
        textAnchor="middle"
      >
        {label}
      </text>
    </g>
  );
}

export function Glow({
  uid,
  cx,
  cy,
  r,
  color,
  opacity = 0.4,
}: {
  uid: string;
  cx: number;
  cy: number;
  r: number;
  color: string;
  opacity?: number;
}) {
  const id = `${uid}-glow-${cx}-${cy}-${r}`;
  return (
    <>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
    </>
  );
}

export function Sparkle({
  x,
  y,
  r = 5,
  color = "#fde68a",
  opacity = 0.9,
}: {
  x: number;
  y: number;
  r?: number;
  color?: string;
  opacity?: number;
}) {
  const s = r * 0.3;
  return (
    <path
      d={`M${x} ${y - r} Q${x + s} ${y - s} ${x + r} ${y} Q${x + s} ${y + s} ${x} ${y + r} Q${x - s} ${y + s} ${x - r} ${y} Q${x - s} ${y - s} ${x} ${y - r} Z`}
      fill={color}
      opacity={opacity}
    />
  );
}

export function Backdrop({
  uid,
  from = "#061a2c",
  mid = "#0a3244",
  to = "#071222",
  glowA = "#22d3ee",
  glowB = "#a78bfa",
}: {
  uid: string;
  from?: string;
  mid?: string;
  to?: string;
  glowA?: string;
  glowB?: string;
}) {
  const dots: Array<[number, number, number]> = [
    [28, 30, 1.4],
    [58, 152, 1.2],
    [104, 20, 1.3],
    [292, 60, 1.3],
    [286, 152, 1.4],
    [244, 18, 1.2],
    [16, 96, 1.3],
    [302, 24, 1.2],
    [192, 26, 1],
    [70, 62, 1],
    [306, 112, 1.1],
    [38, 128, 1],
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="0.55" stopColor={mid} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <radialGradient id={`${uid}-ga`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={glowA} stopOpacity="0.4" />
          <stop offset="1" stopColor={glowA} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-gb`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={glowB} stopOpacity="0.36" />
          <stop offset="1" stopColor={glowB} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
      <circle cx="272" cy="18" r="88" fill={`url(#${uid}-ga)`} />
      <circle cx="28" cy="170" r="94" fill={`url(#${uid}-gb)`} />
      {dots.map(([cx, cy, r]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          fill="#ffffff"
          opacity="0.24"
        />
      ))}
    </>
  );
}

/** Latar kategori untuk scene ilustrasi kamus. */
export const PALETTES = {
  gelombang: {
    from: "#061a2c",
    mid: "#0a3244",
    to: "#071222",
    glowA: "#22d3ee",
    glowB: "#a78bfa",
  },
  bunyi: {
    from: "#170a30",
    mid: "#2a1650",
    to: "#0f0824",
    glowA: "#e879f9",
    glowB: "#8b5cf6",
  },
  mekanika: {
    from: "#04231c",
    mid: "#0a3a2e",
    to: "#041712",
    glowA: "#34d399",
    glowB: "#fbbf24",
  },
  optika: {
    from: "#2a1804",
    mid: "#3a2408",
    to: "#1a0e02",
    glowA: "#fbbf24",
    glowB: "#fb923c",
  },
  suhu: {
    from: "#2b0a14",
    mid: "#43121f",
    to: "#1a050b",
    glowA: "#fb7185",
    glowB: "#fb923c",
  },
  listrik: {
    from: "#071433",
    mid: "#0f2352",
    to: "#050b1f",
    glowA: "#60a5fa",
    glowB: "#818cf8",
  },
  modern: {
    from: "#1f0a2e",
    mid: "#34104a",
    to: "#12051f",
    glowA: "#e879f9",
    glowB: "#22d3ee",
  },
  astronomi: {
    from: "#0a0f2e",
    mid: "#141c4a",
    to: "#060918",
    glowA: "#818cf8",
    glowB: "#fbbf24",
  },
} as const;

export type SceneFn = (uid: string) => ReactNode;
