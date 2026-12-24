const ink = 'var(--color-text-primary)'
const paper = 'var(--color-surface)'
const accent = 'var(--color-illustration)'

const dotGrid = {
  backgroundColor: 'var(--color-surface-hover)',
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='9'%3E%3Ccircle cx='1' cy='1' r='1' fill='%23857d70' fill-opacity='.4'/%3E%3C/svg%3E\")",
  backgroundSize: '9px 9px',
} as const

export type ContributionArtKind = 'crawler' | 'theme' | 'tests'

/** A crawler queue: documents moving toward a stop line, one highlighted. */
function CrawlerArt() {
  return (
    <svg viewBox="0 0 350 150" className="absolute inset-0 h-full w-full" fill="none">
      <path d="M 8 75 H 342" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2 8" />
      {[74, 130, 186].map((x, index) => (
        <g key={x}>
          <rect x={x + 2.5} y="50" width="42" height="58" rx="6" fill={ink} />
          <rect
            x={x}
            y="46"
            width="42"
            height="58"
            rx="6"
            fill={index === 2 ? accent : paper}
            stroke={ink}
            strokeWidth="2.6"
          />
          <path
            d={`M ${x + 9} 62 H ${x + 33} M ${x + 9} 71 H ${x + 33} M ${x + 9} 80 H ${x + 25}`}
            stroke={ink}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      ))}
      <path
        d="M 240 75 H 270 M 262 68 L 270 75 L 262 82"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 280 47 V 103" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

/** A light/dark switch with a sun knob and a crescent moon. */
function ThemeArt() {
  return (
    <svg viewBox="0 0 350 150" className="absolute inset-0 h-full w-full" fill="none">
      <rect x="86" y="43" width="186" height="72" rx="36" fill={ink} />
      <rect x="82" y="39" width="186" height="72" rx="36" fill={accent} stroke={ink} strokeWidth="2.8" />
      <circle cx="124" cy="75" r="28" fill={paper} stroke={ink} strokeWidth="2.6" />
      <circle cx="124" cy="75" r="7" fill={accent} stroke={ink} strokeWidth="2.2" />
      <path
        d="M 137 75 H 144 M 133.19 84.19 L 138.14 89.14 M 124 88 V 95 M 114.81 84.19 L 109.86 89.14 M 111 75 H 104 M 114.81 65.81 L 109.86 60.86 M 124 62 V 55 M 133.19 65.81 L 138.14 60.86"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 212.19 55.08 A 20 20 0 1 0 233.27 80.37 A 17 17 0 0 1 212.19 55.08 Z"
        fill={paper}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** A three-branch test list with passing checks. */
function TestsArt() {
  const rows = [43, 75, 107]
  return (
    <svg viewBox="0 0 350 150" className="absolute inset-0 h-full w-full" fill="none">
      <path
        d="M 63 75 H 96 Q 104 75 104 67 V 51 Q 104 43 112 43 H 140 M 63 75 H 140 M 63 75 H 96 Q 104 75 104 83 V 99 Q 104 107 112 107 H 140"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="55" cy="75" r="8" fill={accent} stroke={ink} strokeWidth="2.6" />
      {rows.map((y) => (
        <g key={y}>
          <rect x="142.5" y={y - 8.5} width="128" height="23" rx="5" fill={ink} />
          <rect x="140" y={y - 11.5} width="128" height="23" rx="5" fill={paper} stroke={ink} strokeWidth="2.4" />
          <path
            d={`M 151 ${y} H 160 M 165 ${y} H 174 M 179 ${y} H 188`}
            stroke={ink}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d={`M 239 ${y - 1} L 243 ${y + 3} L 251 ${y - 6}`}
            stroke={accent}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  )
}

/** Decorative header illustration for a featured contribution card. */
function ContributionArt({ kind }: { kind: ContributionArtKind }) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[350/150] w-full flex-none overflow-hidden border-b border-foreground/10"
      style={dotGrid}
    >
      {kind === 'crawler' && <CrawlerArt />}
      {kind === 'theme' && <ThemeArt />}
      {kind === 'tests' && <TestsArt />}
    </div>
  )
}

export default ContributionArt
