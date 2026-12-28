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
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dash?: string;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 7;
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
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
}) {
  return (
    <g>
      <Arrow x1={(x1 + x2) / 2} y1={(y1 + y2) / 2} x2={x1} y2={y1} color={color} width={width} />
      <Arrow x1={(x1 + x2) / 2} y1={(y1 + y2) / 2} x2={x2} y2={y2} color={color} width={width} />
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
        fill={color}
        fillOpacity={0.14}
        stroke={color}
        strokeOpacity={0.45}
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

export function Check({ x, y, color = "#34d399", scale = 1 }: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r="10" fill={color} fillOpacity="0.18" stroke={color} strokeOpacity="0.6" />
      <path d="M-4.5 0.5 L-1.2 3.8 L5 -3.2" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export function Cross({ x, y, color = "#fb7185", scale = 1 }: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r="10" fill={color} fillOpacity="0.16" stroke={color} strokeOpacity="0.55" />
      <path d="M-3.6 -3.6 L3.6 3.6 M3.6 -3.6 L-3.6 3.6" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </g>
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
  const dots: Array<[number, number]> = [
    [28, 30],
    [58, 150],
    [104, 22],
    [292, 62],
    [286, 150],
    [242, 20],
    [16, 96],
    [300, 22],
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
          <stop offset="0" stopColor={glowA} stopOpacity="0.42" />
          <stop offset="1" stopColor={glowA} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-gb`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={glowB} stopOpacity="0.38" />
          <stop offset="1" stopColor={glowB} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
      <circle cx="270" cy="20" r="86" fill={`url(#${uid}-ga)`} />
      <circle cx="30" cy="168" r="92" fill={`url(#${uid}-gb)`} />
      {dots.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.4" fill="#ffffff" opacity="0.22" />
      ))}
    </>
  );
}

/** Latar kategori untuk scene ilustrasi. */
export const PALETTES = {
  getaran: { from: "#061a2c", mid: "#0a3244", to: "#071222", glowA: "#22d3ee", glowB: "#a78bfa" },
  bunyi: { from: "#170a30", mid: "#2a1650", to: "#0f0824", glowA: "#e879f9", glowB: "#8b5cf6" },
  newton: { from: "#04231c", mid: "#0a3a2e", to: "#041712", glowA: "#34d399", glowB: "#fbbf24" },
  optika: { from: "#2a1804", mid: "#3a2408", to: "#1a0e02", glowA: "#fbbf24", glowB: "#fb923c" },
  suhu: { from: "#2b0a14", mid: "#43121f", to: "#1a050b", glowA: "#fb7185", glowB: "#fb923c" },
  listrik: { from: "#071433", mid: "#0f2352", to: "#050b1f", glowA: "#60a5fa", glowB: "#818cf8" },
} as const;

export type SceneFn = (stage: number, uid: string) => ReactNode;
