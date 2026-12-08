// Animated data-pipeline graphic: sources -> transform -> decisions.

const sources = [
  { y: 50, label: "EVENTS" },
  { y: 130, label: "ADS" },
  { y: 210, label: "PRODUCT" },
  { y: 290, label: "FINANCE" },
];
const outputs = [
  { y: 90, label: "METRICS" },
  { y: 170, label: "AI INSIGHT" },
  { y: 250, label: "DECISIONS" },
];

const HUB = { x: 240, y: 170 };

const inPath = (y: number) => `M 70 ${y} C 160 ${y}, 150 ${HUB.y}, ${HUB.x - 34} ${HUB.y}`;
const outPath = (y: number) => `M ${HUB.x + 34} ${HUB.y} C 330 ${HUB.y}, 320 ${y}, 400 ${y}`;

export function Pipeline() {
  return (
    <svg viewBox="0 0 495 340" className="h-auto w-full" role="img" aria-label="Data flowing from sources through a transformation layer into metrics, AI insight and decisions">
      <defs>
        <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" style={{ stopColor: "rgb(var(--accent-rgb))", stopOpacity: 0.35 }} />
          <stop offset="100%" style={{ stopColor: "rgb(var(--accent-rgb))", stopOpacity: 0 }} />
        </radialGradient>
        {sources.map((s, i) => (
          <path key={`in${i}`} id={`in${i}`} d={inPath(s.y)} />
        ))}
        {outputs.map((o, i) => (
          <path key={`out${i}`} id={`out${i}`} d={outPath(o.y)} />
        ))}
      </defs>

      {/* wires */}
      {sources.map((s, i) => (
        <use key={`win${i}`} href={`#in${i}`} fill="none" className="stroke-fg/15" strokeWidth="1" />
      ))}
      {outputs.map((o, i) => (
        <use key={`wout${i}`} href={`#out${i}`} fill="none" className="stroke-acid/50" strokeWidth="1" strokeDasharray="3 4" />
      ))}

      {/* packets */}
      <g className="packet-group">
        {sources.map((s, i) => (
          <circle key={`p${i}`} r="2.5" className="fill-fg">
            <animateMotion dur={`${2.6 + i * 0.45}s`} repeatCount="indefinite" begin={`${i * 0.5}s`}>
              <mpath href={`#in${i}`} />
            </animateMotion>
          </circle>
        ))}
        {outputs.map((o, i) => (
          <rect key={`q${i}`} x="-3" y="-3" width="6" height="6" className="fill-acid">
            <animateMotion dur={`${2.2 + i * 0.35}s`} repeatCount="indefinite" begin={`${0.8 + i * 0.4}s`}>
              <mpath href={`#out${i}`} />
            </animateMotion>
          </rect>
        ))}
      </g>

      {/* source nodes */}
      {sources.map((s) => (
        <g key={s.label}>
          <rect x="58" y={s.y - 6} width="12" height="12" className="fill-ink-2 stroke-fg/40" />
          <text x="48" y={s.y + 3.5} textAnchor="end" className="fill-muted font-mono" fontSize="9.5" letterSpacing="1.2">
            {s.label}
          </text>
        </g>
      ))}

      {/* hub */}
      <circle cx={HUB.x} cy={HUB.y} r="70" fill="url(#hubGlow)" />
      <rect x={HUB.x - 34} y={HUB.y - 34} width="68" height="68" className="fill-ink-2 stroke-acid" />
      <rect x={HUB.x - 40} y={HUB.y - 40} width="80" height="80" fill="none" className="stroke-acid/30" strokeDasharray="2 5" />
      <text x={HUB.x} y={HUB.y - 3} textAnchor="middle" className="fill-acid font-mono" fontSize="9" letterSpacing="1.5">
        MODEL
      </text>
      <text x={HUB.x} y={HUB.y + 11} textAnchor="middle" className="fill-muted font-mono" fontSize="7.5" letterSpacing="1.2">
        ELT · QA · AI
      </text>

      {/* output nodes */}
      {outputs.map((o) => (
        <g key={o.label}>
          <rect x="400" y={o.y - 6} width="12" height="12" className="fill-acid" />
          <text x="420" y={o.y + 3.5} className="fill-fg font-mono" fontSize="9.5" letterSpacing="1.2">
            {o.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
