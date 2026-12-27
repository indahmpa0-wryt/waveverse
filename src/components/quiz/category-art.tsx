import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { QuizCategoryId } from "@/lib/quiz/types";

function getaranArt(): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id="art-gg-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#061a2c" />
          <stop offset="0.55" stopColor="#0a3244" />
          <stop offset="1" stopColor="#071222" />
        </linearGradient>
        <linearGradient id="art-gg-wave" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="0.55" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id="art-gg-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.34" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#art-gg-bg)" />
      <circle cx="262" cy="26" r="70" fill="#22d3ee" opacity="0.16" />
      <circle cx="42" cy="140" r="64" fill="#7c3aed" opacity="0.18" />
      <g stroke="#9bd8ff" strokeOpacity="0.07">
        <line x1="0" y1="40" x2="320" y2="40" />
        <line x1="0" y1="80" x2="320" y2="80" />
        <line x1="0" y1="120" x2="320" y2="120" />
      </g>
      <path
        d="M-20 84 C 5 54, 30 54, 55 84 S 105 114, 130 84 S 180 54, 205 84 S 255 114, 280 84 S 330 54, 355 84"
        fill="none"
        stroke="#a78bfa"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <path
        d="M-20 96 C 5 66, 30 66, 55 96 S 105 126, 130 96 S 180 66, 205 96 S 255 126, 280 96 S 330 66, 355 96"
        fill="none"
        stroke="#67e8f9"
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <path
        d="M-20 108 C 10 78, 40 78, 70 108 S 130 138, 160 108 S 220 78, 250 108 S 310 138, 340 108 V160 H-20 Z"
        fill="url(#art-gg-fill)"
      />
      <path
        d="M-20 108 C 10 78, 40 78, 70 108 S 130 138, 160 108 S 220 78, 250 108 S 310 138, 340 108"
        fill="none"
        stroke="url(#art-gg-wave)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {[70, 160, 250].map((cx, index) => (
        <g key={cx}>
          <circle cx={cx} cy="108" r="11" fill="none" stroke={index === 1 ? "#a78bfa" : "#67e8f9"} strokeOpacity="0.5" />
          <circle cx={cx} cy="108" r="4.5" fill={index === 1 ? "#c4b5fd" : "#e0faff"} />
        </g>
      ))}
      {[40, 130, 220, 295].map((cx) => (
        <circle key={cx} cx={cx} cy="79" r="2.4" fill="#ffffff" opacity="0.75" />
      ))}
    </>
  );
}

function bunyiArt(): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id="art-by-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#120a2c" />
          <stop offset="0.55" stopColor="#271257" />
          <stop offset="1" stopColor="#0c0720" />
        </linearGradient>
        <linearGradient id="art-by-cone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5f3ff" />
          <stop offset="0.5" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#art-by-bg)" />
      <circle cx="250" cy="40" r="80" fill="#a78bfa" opacity="0.2" />
      <circle cx="40" cy="140" r="60" fill="#e879f9" opacity="0.16" />
      <circle cx="150" cy="82" r="122" fill="none" stroke="#c4b5fd" strokeOpacity="0.08" />
      <circle cx="150" cy="82" r="92" fill="none" stroke="#c4b5fd" strokeOpacity="0.1" />
      <rect x="38" y="62" width="30" height="40" rx="8" fill="url(#art-by-cone)" />
      <rect x="46" y="72" width="14" height="20" rx="4" fill="#2e1065" opacity="0.5" />
      <path d="M68 68 L112 42 V122 L68 96 Z" fill="url(#art-by-cone)" />
      <path d="M112 42 V122" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
      <path d="M138 56 C 152 68, 152 96, 138 108" fill="none" stroke="#ddd6fe" strokeWidth="5" strokeLinecap="round" />
      <path d="M164 40 C 190 62, 190 102, 164 124" fill="none" stroke="#c4b5fd" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <path d="M192 24 C 228 54, 228 110, 192 140" fill="none" stroke="#e879f9" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      <path d="M222 10 C 268 48, 268 116, 222 154" fill="none" stroke="#f0abfc" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
      <circle cx="270" cy="42" r="4" fill="#f5f3ff" opacity="0.85" />
      <circle cx="286" cy="80" r="3" fill="#f0abfc" opacity="0.7" />
      <circle cx="272" cy="118" r="3.5" fill="#c4b5fd" opacity="0.7" />
      <circle cx="292" cy="132" r="2" fill="#ffffff" opacity="0.5" />
    </>
  );
}

function newtonArt(): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id="art-hn-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#04201a" />
          <stop offset="0.55" stopColor="#0a3b2c" />
          <stop offset="1" stopColor="#04130f" />
        </linearGradient>
        <linearGradient id="art-hn-block" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6ee7b7" />
          <stop offset="1" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id="art-hn-arrow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a7f3d0" />
          <stop offset="1" stopColor="#fbbf24" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#art-hn-bg)" />
      <circle cx="252" cy="36" r="72" fill="#34d399" opacity="0.18" />
      <circle cx="44" cy="140" r="56" fill="#fbbf24" opacity="0.12" />
      <line x1="30" y1="126" x2="290" y2="126" stroke="#a7f3d0" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      <g stroke="#a7f3d0" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round">
        <line x1="34" y1="70" x2="64" y2="70" />
        <line x1="22" y1="84" x2="58" y2="84" />
        <line x1="40" y1="98" x2="64" y2="98" />
      </g>
      <rect x="86" y="68" width="78" height="58" rx="12" fill="url(#art-hn-block)" />
      <rect x="86" y="68" width="78" height="16" rx="8" fill="#ffffff" opacity="0.22" />
      <rect x="98" y="86" width="54" height="4" rx="2" fill="#064e3b" opacity="0.35" />
      <rect x="98" y="98" width="38" height="4" rx="2" fill="#064e3b" opacity="0.25" />
      <line x1="184" y1="94" x2="258" y2="94" stroke="url(#art-hn-arrow)" strokeWidth="5" strokeLinecap="round" />
      <path d="M252 82 L272 94 L252 106 Z" fill="#fbbf24" />
      <text x="224" y="76" fill="#fde68a" fontSize="17" fontWeight="700" fontFamily="var(--font-display), sans-serif" textAnchor="middle">
        F
      </text>
      <line x1="188" y1="56" x2="230" y2="56" stroke="#a7f3d0" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6" />
      <text x="240" y="61" fill="#a7f3d0" fontSize="14" fontWeight="700" fontFamily="var(--font-display), sans-serif">
        a
      </text>
      <line x1="86" y1="114" x2="52" y2="114" stroke="#fbbf24" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 107 L44 114 L58 121 Z" fill="#fbbf24" fillOpacity="0.85" />
      <circle cx="264" cy="126" r="3" fill="#6ee7b7" />
      <circle cx="280" cy="118" r="2" fill="#a7f3d0" opacity="0.7" />
    </>
  );
}

function optikaArt(): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id="art-op-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1304" />
          <stop offset="0.55" stopColor="#3a2408" />
          <stop offset="1" stopColor="#140c03" />
        </linearGradient>
        <linearGradient id="art-op-prism" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fef3c7" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fbbf24" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#art-op-bg)" />
      <circle cx="248" cy="42" r="78" fill="#fbbf24" opacity="0.18" />
      <circle cx="38" cy="140" r="56" fill="#fb923c" opacity="0.14" />
      <line x1="0" y1="58" x2="94" y2="88" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" opacity="0.16" />
      <line x1="0" y1="58" x2="94" y2="88" stroke="#fffbeb" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M140 30 L204 130 L60 130 Z" fill="url(#art-op-prism)" stroke="#fde68a" strokeWidth="3" strokeLinejoin="round" />
      <line x1="94" y1="88" x2="188" y2="110" stroke="#fef3c7" strokeWidth="2.5" strokeLinecap="round" />
      <g strokeWidth="3.5" strokeLinecap="round" fill="none">
        <line x1="188" y1="110" x2="316" y2="44" stroke="#fb7185" />
        <line x1="188" y1="110" x2="318" y2="62" stroke="#fb923c" />
        <line x1="188" y1="110" x2="320" y2="80" stroke="#facc15" />
        <line x1="188" y1="110" x2="320" y2="98" stroke="#4ade80" />
        <line x1="188" y1="110" x2="318" y2="116" stroke="#38bdf8" />
        <line x1="188" y1="110" x2="316" y2="134" stroke="#a78bfa" />
      </g>
      <circle cx="52" cy="42" r="3" fill="#fde68a" opacity="0.8" />
      <circle cx="78" cy="28" r="2" fill="#ffffff" opacity="0.5" />
      <circle cx="252" cy="132" r="2.5" fill="#fde68a" opacity="0.7" />
      <circle cx="286" cy="24" r="2" fill="#ffffff" opacity="0.4" />
    </>
  );
}

function suhuArt(): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id="art-sk-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a0b14" />
          <stop offset="0.55" stopColor="#441320" />
          <stop offset="1" stopColor="#16060b" />
        </linearGradient>
        <linearGradient id="art-sk-hot" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fb7185" />
          <stop offset="0.55" stopColor="#fb923c" />
          <stop offset="1" stopColor="#fde047" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#art-sk-bg)" />
      <circle cx="246" cy="48" r="72" fill="#fb7185" opacity="0.2" />
      <circle cx="40" cy="136" r="56" fill="#fbbf24" opacity="0.12" />
      <circle cx="250" cy="48" r="18" fill="#fbbf24" />
      <circle cx="250" cy="48" r="24" fill="none" stroke="#fde68a" strokeWidth="5" opacity="0.3" />
      <g stroke="#fde68a" strokeWidth="3" strokeLinecap="round" opacity="0.7">
        <line x1="250" y1="14" x2="250" y2="20" />
        <line x1="250" y1="76" x2="250" y2="82" />
        <line x1="216" y1="48" x2="222" y2="48" />
        <line x1="278" y1="48" x2="284" y2="48" />
        <line x1="227" y1="25" x2="232" y2="30" />
        <line x1="268" y1="66" x2="273" y2="71" />
        <line x1="273" y1="25" x2="268" y2="30" />
        <line x1="232" y1="66" x2="227" y2="71" />
      </g>
      <rect x="75" y="24" width="30" height="96" rx="15" fill="#1c0a12" fillOpacity="0.6" stroke="#fecdd3" strokeWidth="3" />
      <circle cx="90" cy="128" r="21" fill="#1c0a12" stroke="#fecdd3" strokeWidth="3" />
      <circle cx="90" cy="128" r="14" fill="url(#art-sk-hot)" />
      <rect x="83" y="62" width="14" height="60" rx="7" fill="url(#art-sk-hot)" />
      <rect x="86" y="64" width="4" height="50" rx="2" fill="#ffffff" opacity="0.35" />
      <g stroke="#fecdd3" strokeWidth="2.5" strokeLinecap="round" opacity="0.65">
        <line x1="112" y1="42" x2="122" y2="42" />
        <line x1="112" y1="56" x2="118" y2="56" />
        <line x1="112" y1="70" x2="122" y2="70" />
        <line x1="112" y1="84" x2="118" y2="84" />
        <line x1="112" y1="98" x2="122" y2="98" />
      </g>
      <g fill="none" stroke="#fdba74" strokeWidth="3" strokeLinecap="round" opacity="0.65">
        <path d="M150 66 C 158 54, 142 44, 150 30" />
        <path d="M172 78 C 180 66, 164 56, 172 42" />
        <path d="M194 66 C 202 54, 186 44, 194 30" />
      </g>
      <g fill="#bae6fd" opacity="0.65">
        <circle cx="286" cy="104" r="3" />
        <circle cx="300" cy="122" r="2" />
        <circle cx="272" cy="134" r="2.5" />
        <circle cx="244" cy="128" r="2" />
      </g>
    </>
  );
}

function listrikArt(): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id="art-lm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#050f24" />
          <stop offset="0.55" stopColor="#0d2450" />
          <stop offset="1" stopColor="#040a17" />
        </linearGradient>
        <linearGradient id="art-lm-bolt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0f2fe" />
          <stop offset="0.45" stopColor="#60a5fa" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#art-lm-bg)" />
      <circle cx="160" cy="80" r="82" fill="#60a5fa" opacity="0.16" />
      <circle cx="282" cy="30" r="48" fill="#a78bfa" opacity="0.16" />
      <g fill="none" stroke="#93c5fd" strokeOpacity="0.35">
        <ellipse cx="160" cy="80" rx="132" ry="46" transform="rotate(-18 160 80)" />
        <ellipse cx="160" cy="80" rx="104" ry="34" transform="rotate(22 160 80)" strokeDasharray="3 7" />
        <ellipse cx="160" cy="80" rx="76" ry="24" transform="rotate(-8 160 80)" strokeOpacity="0.22" />
      </g>
      <path d="M136 22 L80 90 H114 L100 146 L172 68 H136 Z" fill="#60a5fa" opacity="0.25" />
      <path
        d="M132 18 L76 86 H110 L96 142 L168 64 H132 Z"
        fill="url(#art-lm-bolt)"
        stroke="#eff6ff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="264" cy="62" r="14" fill="#1d4ed8" stroke="#bfdbfe" strokeWidth="2.5" />
      <path d="M258 62 H270 M264 56 V68" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="58" cy="110" r="12" fill="#4c1d95" stroke="#ddd6fe" strokeWidth="2.5" />
      <path d="M52 110 H64" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="224" cy="112" r="3" fill="#bfdbfe" opacity="0.8" />
      <circle cx="286" cy="96" r="2.5" fill="#c4b5fd" opacity="0.7" />
      <circle cx="46" cy="44" r="2.5" fill="#93c5fd" opacity="0.6" />
    </>
  );
}

function usahaArt(): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id="art-ue-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#081d0c" />
          <stop offset="0.55" stopColor="#14391a" />
          <stop offset="1" stopColor="#05120a" />
        </linearGradient>
        <linearGradient id="art-ue-ball" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecfccb" />
          <stop offset="0.5" stopColor="#a3e635" />
          <stop offset="1" stopColor="#22c55e" />
        </linearGradient>
        <linearGradient id="art-ue-bar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#22c55e" />
          <stop offset="1" stopColor="#bef264" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#art-ue-bg)" />
      <circle cx="250" cy="46" r="74" fill="#a3e635" opacity="0.16" />
      <circle cx="36" cy="138" r="56" fill="#22c55e" opacity="0.16" />
      <path d="M26 40 L190 126 L26 126 Z" fill="#a3e635" opacity="0.08" />
      <line x1="20" y1="126" x2="300" y2="126" stroke="#bef264" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
      <line x1="26" y1="40" x2="190" y2="126" stroke="#d9f99d" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.8" />
      <g stroke="#d9f99d" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round">
        <line x1="68" y1="58" x2="50" y2="49" />
        <line x1="80" y1="70" x2="62" y2="61" />
        <line x1="58" y1="70" x2="44" y2="63" />
      </g>
      <circle cx="110" cy="78" r="15" fill="url(#art-ue-ball)" />
      <circle cx="105" cy="73" r="4.5" fill="#ffffff" opacity="0.55" />
      <rect x="224" y="56" width="20" height="70" rx="7" fill="#bef264" fillOpacity="0.18" />
      <rect x="224" y="74" width="20" height="52" rx="7" fill="url(#art-ue-bar)" />
      <rect x="254" y="56" width="20" height="70" rx="7" fill="#bef264" fillOpacity="0.18" />
      <rect x="254" y="92" width="20" height="34" rx="7" fill="url(#art-ue-bar)" opacity="0.8" />
      <rect x="284" y="56" width="20" height="70" rx="7" fill="#bef264" fillOpacity="0.18" />
      <rect x="284" y="82" width="20" height="44" rx="7" fill="url(#art-ue-bar)" opacity="0.9" />
      <path d="M52 20 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" fill="#fef9c3" opacity="0.85" />
      <circle cx="158" cy="34" r="3" fill="#ffffff" opacity="0.55" />
      <circle cx="188" cy="56" r="2" fill="#ffffff" opacity="0.4" />
    </>
  );
}

function parabolaArt(): ReactNode {
  return (
    <>
      <defs>
        <linearGradient id="art-gp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b1730" />
          <stop offset="0.55" stopColor="#1b2a52" />
          <stop offset="1" stopColor="#0a1024" />
        </linearGradient>
        <linearGradient id="art-gp-ball" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffedd5" />
          <stop offset="0.5" stopColor="#fdba74" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#art-gp-bg)" />
      <circle cx="156" cy="48" r="76" fill="#fb923c" opacity="0.18" />
      <circle cx="286" cy="130" r="52" fill="#38bdf8" opacity="0.14" />
      <g stroke="#cbd5f5" strokeOpacity="0.07">
        <line x1="36" y1="0" x2="36" y2="160" />
        <line x1="100" y1="0" x2="100" y2="160" />
        <line x1="164" y1="0" x2="164" y2="160" />
        <line x1="228" y1="0" x2="228" y2="160" />
        <line x1="292" y1="0" x2="292" y2="160" />
        <line x1="0" y1="92" x2="320" y2="92" />
      </g>
      <line x1="14" y1="132" x2="306" y2="132" stroke="#fdba74" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M26 132 Q 156 -52 286 132"
        fill="none"
        stroke="#fdba74"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="2 10"
      />
      <line x1="156" y1="40" x2="156" y2="132" stroke="#93c5fd" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="4 6" />
      <line x1="156" y1="40" x2="266" y2="40" stroke="#fdba74" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M254 34 L268 40 L254 46 Z" fill="#fdba74" />
      <text x="214" y="30" fill="#fed7aa" fontSize="13" fontWeight="600" fontFamily="var(--font-sans), sans-serif" textAnchor="middle">
        vx
      </text>
      <circle cx="156" cy="40" r="16" fill="#fb923c" opacity="0.25" />
      <circle cx="156" cy="40" r="10.5" fill="url(#art-gp-ball)" />
      <circle cx="152.5" cy="36.5" r="3.2" fill="#ffffff" opacity="0.6" />
      <circle cx="26" cy="132" r="10" fill="none" stroke="#fdba74" strokeOpacity="0.5" />
      <circle cx="26" cy="132" r="5" fill="#fdba74" />
      <circle cx="286" cy="132" r="10" fill="none" stroke="#7dd3fc" strokeOpacity="0.5" />
      <circle cx="286" cy="132" r="5" fill="#7dd3fc" />
      <circle cx="88" cy="65" r="3.5" fill="#ffffff" opacity="0.75" />
      <circle cx="224" cy="65" r="3.5" fill="#ffffff" opacity="0.75" />
    </>
  );
}

const artByCategory: Record<QuizCategoryId, () => ReactNode> = {
  "getaran-dan-gelombang": getaranArt,
  bunyi: bunyiArt,
  "hukum-newton": newtonArt,
  optika: optikaArt,
  "suhu-dan-kalor": suhuArt,
  "listrik-dan-magnet": listrikArt,
  "usaha-dan-energi": usahaArt,
  "gerak-parabola": parabolaArt,
};

export function CategoryArt({
  category,
  className,
}: {
  category: QuizCategoryId;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)} aria-hidden="true">
      <svg
        viewBox="0 0 320 160"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        role="presentation"
        focusable="false"
      >
        {artByCategory[category]()}
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-white/[0.04]" />
    </div>
  );
}
