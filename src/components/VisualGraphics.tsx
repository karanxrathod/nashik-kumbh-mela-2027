import type { CrowdLevel } from '../data/kumbhData';

/**
 * Clean architectural SVG showing the two Kumbh locations connected by the Godavari River.
 */
export function DualHubVisualDiagram() {
  return (
    <svg
      viewBox="0 0 420 170"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Visual diagram of Trimbakeshwar temple and Nashik Ramkund connected along a 28 kilometer river corridor"
    >
      <defs>
        <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#14535C" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#14535C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#B84315" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {/* Brahmagiri Mountain Silhouette (Left) */}
      <path
        d="M 10 128 L 54 60 L 92 98 L 122 72 L 160 128 Z"
        fill="#14535C"
        fillOpacity="0.1"
      />
      {/* Stylized Temple Shikhar at Trimbakeshwar */}
      <path
        d="M 74 114 L 74 96 L 84 74 L 94 96 L 94 114 Z"
        fill="#14535C"
        fillOpacity="0.85"
      />
      <circle cx="84" cy="70" r="2.5" fill="#A17523" />

      {/* Godavari River Flowing Curve */}
      <path
        d="M 48 126 C 120 112, 165 144, 230 132 C 290 120, 330 105, 392 126"
        fill="none"
        stroke="url(#riverGrad)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M 48 126 C 120 112, 165 144, 230 132 C 290 120, 330 105, 392 126"
        fill="none"
        stroke="#14535C"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Ramkund Ghat Steps & Pavilion (Right) */}
      <rect x="304" y="96" width="54" height="16" rx="2" fill="#B84315" fillOpacity="0.85" />
      <path d="M 300 96 L 331 74 L 362 96 Z" fill="#B84315" />
      <rect x="296" y="114" width="70" height="4" rx="1" fill="#A17523" fillOpacity="0.7" />
      <rect x="290" y="120" width="82" height="4" rx="1" fill="#A17523" fillOpacity="0.45" />

      {/* 28 km Distance Pill */}
      <line
        x1="115"
        y1="88"
        x2="288"
        y2="88"
        stroke="#78716C"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <rect
        x="166"
        y="76"
        width="88"
        height="22"
        rx="11"
        fill="rgba(255,255,255,0.88)"
        stroke="#DFD4C3"
      />
      <text
        x="210"
        y="91"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="#1C1917"
      >
        28 km apart
      </text>

      {/* Labels */}
      <text x="84" y="146" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#14535C">
        Trimbakeshwar
      </text>
      <text x="84" y="160" textAnchor="middle" fontSize="9.5" fill="#57534E">
        Kushavarta · Shaiva
      </text>

      <text x="331" y="146" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#9A3412">
        Nashik City
      </text>
      <text x="331" y="160" textAnchor="middle" fontSize="9.5" fill="#57534E">
        Ramkund · Vaishnava
      </text>
    </svg>
  );
}

/**
 * Ambient layered SVG wave backdrop sitting behind frosted glass cards.
 */
export function AmbientBackdropCanvas() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute -top-36 -left-24 w-[46rem] h-[46rem] rounded-full bg-[#14535C]/20 blur-3xl" />
      <div className="absolute top-[15%] -right-28 w-[44rem] h-[44rem] rounded-full bg-[#E06D3B]/20 blur-3xl" />
      <div className="absolute -bottom-40 left-[22%] w-[42rem] h-[42rem] rounded-full bg-[#C9963B]/20 blur-3xl" />
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-35"
      >
        <path
          d="M0 640 C 320 560, 620 740, 980 620 C 1180 555, 1340 580, 1440 620 L 1440 900 L 0 900 Z"
          fill="#14535C"
          fillOpacity="0.08"
        />
        <path
          d="M0 730 C 380 670, 740 810, 1140 710 C 1280 675, 1380 690, 1440 715 L 1440 900 L 0 900 Z"
          fill="#B84315"
          fillOpacity="0.07"
        />
      </svg>
    </div>
  );
}

/**
 * Simple visual 3-dot crowd indicator replacing heavy jargon badges.
 */
export function CrowdLevelDots({ level }: { level: CrowdLevel }) {
  const filled = level === 'extreme' ? 3 : level === 'high' ? 2 : 1;
  const label =
    level === 'extreme'
      ? 'Very Busy'
      : level === 'high'
      ? 'Busy'
      : level === 'moderate'
      ? 'Moderate'
      : 'Calm';
  const color =
    level === 'extreme'
      ? 'bg-[#B84315]'
      : level === 'high'
      ? 'bg-[#A17523]'
      : 'bg-[#14535C]';

  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#44403C]">
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={`w-2 h-2 rounded-full ${dot <= filled ? color : 'bg-[#D6CBBA]'}`}
          />
        ))}
      </span>
      <span>{label}</span>
    </span>
  );
}
