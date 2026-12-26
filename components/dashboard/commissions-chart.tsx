import { DEMO_COMMISSIONS_SERIES } from "@/services/demo";

/**
 * Graphique d'historique des commissions — SVG pur, rendu côté serveur,
 * sans dépendance externe et sans JavaScript client.
 * Série de démonstration, marquée comme telle par la section parente.
 */
export function CommissionsChart() {
  const series = DEMO_COMMISSIONS_SERIES;
  const width = 320;
  const height = 150;
  const padX = 10;
  const padTop = 14;
  const padBottom = 26;

  const max = Math.max(...series.map((p) => p.amount));
  const min = 0;
  const span = max - min || 1;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;

  const points = series.map((p, i) => ({
    x: padX + (i * innerW) / (series.length - 1),
    y: padTop + innerH - ((p.amount - min) / span) * innerH,
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const last = points[points.length - 1];
  const first = points[0];
  const areaPath = `${linePath} L${last.x.toFixed(1)},${(padTop + innerH).toFixed(1)} L${first.x.toFixed(1)},${(padTop + innerH).toFixed(1)} Z`;

  const gridRatios = [0.25, 0.5, 0.75];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label="Graphique de démonstration : évolution hebdomadaire des commissions"
    >
      <defs>
        <linearGradient id="vestora-gold-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8a24b" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#c8a24b" stopOpacity="0" />
        </linearGradient>
      </defs>

      {gridRatios.map((r) => {
        const y = padTop + innerH * r;
        return (
          <line
            key={r}
            x1={padX}
            x2={width - padX}
            y1={y}
            y2={y}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        );
      })}

      <path d={areaPath} fill="url(#vestora-gold-area)" />
      <path
        d={linePath}
        fill="none"
        stroke="#c8a24b"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx={last.x} cy={last.y} r="7" fill="#c8a24b" opacity="0.18" />
      <circle cx={last.x} cy={last.y} r="3.5" fill="#c8a24b" />

      <text
        x={padX}
        y={height - 8}
        fontSize="9"
        fill="#9d9da4"
        textAnchor="start"
      >
        {series[0].label}
      </text>
      <text
        x={width - padX}
        y={height - 8}
        fontSize="9"
        fill="#9d9da4"
        textAnchor="end"
      >
        {series[series.length - 1].label}
      </text>
    </svg>
  );
}
