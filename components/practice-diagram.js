// The practice as one whole in three parts, cycling clockwise: a refined take
// on the original pie graphic. Coordinates are precomputed (centre 200,200,
// radius 150) so the server and browser render identical markup.

const SEGMENTS = [
  {
    label: ["Portfolio", "Architecture"],
    path: "M200 200L70.1 275A150 150 0 0 1 200 50Z",
    offset: "-3.46 -2", // pushed out along its bisector to open the gaps
    fill: "var(--forest)",
    lx: 127.25,
    ly: 158,
  },
  {
    label: ["Financial", "Planning"],
    path: "M200 200L200 50A150 150 0 0 1 329.9 275Z",
    offset: "3.46 -2",
    fill: "var(--primary)",
    lx: 272.75,
    ly: 158,
  },
  {
    label: ["Tax-Optimized", "Strategies"],
    path: "M200 200L329.9 275A150 150 0 0 1 70.1 275Z",
    offset: "0 4",
    fill: "#47776a", // lightest green that keeps the label at 4.5:1 contrast
    lx: 200,
    ly: 284,
  },
];

// Clockwise arrows around the outside, one per segment.
const ARROWS = [
  "M223.94 29.67A172 172 0 0 1 361.63 258.83",
  "M335.54 305.89A172 172 0 0 1 68.24 310.56",
  "M40.52 264.43A172 172 0 0 1 170.13 30.61",
];

export function PracticeDiagram({ className }) {
  return (
    <figure className={className}>
      <svg viewBox="14 14 372 372" role="img" aria-labelledby="practice-title" className="h-auto w-full">
        <title id="practice-title">
          Portfolio architecture, financial planning and tax-optimized strategies as one continuous, integrated practice
        </title>
        <defs>
          <marker
            id="practice-arrow"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M0 0L10 5L0 10z" fill="var(--brass)" />
          </marker>
        </defs>

        {ARROWS.map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="var(--brass)"
            strokeWidth="2.5"
            strokeLinecap="round"
            markerEnd="url(#practice-arrow)"
          />
        ))}

        {SEGMENTS.map((s) => (
          <g key={s.path} transform={`translate(${s.offset})`}>
            <path d={s.path} fill={s.fill} />
            <text
              x={s.lx}
              y={s.ly - 4.5}
              textAnchor="middle"
              fill="var(--primary-foreground)"
              style={{ fontFamily: "var(--font-serif)", fontSize: 17, letterSpacing: "-0.005em" }}
            >
              {s.label.map((line, i) => (
                <tspan key={line} x={s.lx} dy={i === 0 ? 0 : 21}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
