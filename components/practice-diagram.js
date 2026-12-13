// Three overlapping disciplines that make up one practice. Drawn inline so it
// uses the site's fonts and colours instead of a raster graphic.
const CIRCLES = [
  { cx: 240, cy: 158, label: ["Portfolio", "Architecture"], lx: 240, ly: 98 },
  { cx: 172, cy: 276, label: ["Tax-Optimized", "Strategies"], lx: 138, ly: 318 },
  { cx: 308, cy: 276, label: ["Financial", "Planning"], lx: 342, ly: 318 },
];

export function PracticeDiagram({ className }) {
  return (
    <figure className={className}>
      <svg viewBox="0 0 480 470" role="img" aria-labelledby="practice-title" className="h-auto w-full">
        <title id="practice-title">
          Portfolio architecture, tax-optimized strategies and financial planning as one integrated practice
        </title>
        <defs>
          <radialGradient id="pd-fill" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.04" />
          </radialGradient>
        </defs>

        {/* outer orbit */}
        <circle cx="240" cy="236" r="222" fill="none" stroke="var(--border)" strokeWidth="1" />
        <circle cx="240" cy="236" r="206" fill="none" stroke="var(--brass)" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 7" />
        {/* markers at 0°, 120° and 240° on the orbit (rounded so server and client agree) */}
        {[[240, 14], [432.26, 347], [47.74, 347]].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="3.5" fill="var(--brass)" />
        ))}

        {CIRCLES.map((c) => (
          <circle key={c.lx} cx={c.cx} cy={c.cy} r="122" fill="url(#pd-fill)" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.25" />
        ))}

        {CIRCLES.map((c) => (
          <text
            key={`t${c.lx}`}
            x={c.lx}
            y={c.ly}
            textAnchor="middle"
            fill="var(--foreground)"
            style={{ fontFamily: "var(--font-serif)", fontSize: 19, letterSpacing: "-0.01em" }}
          >
            {c.label.map((line, i) => (
              <tspan key={line} x={c.lx} dy={i === 0 ? 0 : 24}>
                {line}
              </tspan>
            ))}
          </text>
        ))}

        {/* integrated core */}
        <rect x="231" y="227" width="18" height="18" transform="rotate(45 240 236)" fill="var(--primary)" />
      </svg>
    </figure>
  );
}
