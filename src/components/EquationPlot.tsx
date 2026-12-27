import { formatNumber, type LinearDetails, type QuadraticDetails } from '../lib/mathSolver';

interface EquationPlotProps {
  kind: 'linear' | 'quadratic';
  variable: string;
  linear?: LinearDetails;
  quadratic?: QuadraticDetails;
}

export function EquationPlot({ kind, variable, linear, quadratic }: EquationPlotProps) {
  const width = 460;
  const height = 220;
  const pad = 28;

  // Determine plotting window around roots and vertex
  let xMin = -5;
  let xMax = 5;
  let evalFn: (x: number) => number;
  let roots: number[] = [];

  if (kind === 'linear' && linear) {
    evalFn = (x: number) => linear.slope * x + linear.intercept;
    roots = [linear.root];
    const span = Math.max(4, Math.abs(linear.root) * 0.6 + 3);
    xMin = linear.root - span;
    xMax = linear.root + span;
  } else if (kind === 'quadratic' && quadratic) {
    evalFn = (x: number) => quadratic.a * x * x + quadratic.b * x + quadratic.c;
    roots = quadratic.numericRoots;
    if (roots.length === 2) {
      const mid = (roots[0] + roots[1]) / 2;
      const halfSpan = Math.max(3, (roots[1] - roots[0]) * 1.15 + 1.5);
      xMin = mid - halfSpan;
      xMax = mid + halfSpan;
    } else {
      const vx = quadratic.vertex.x;
      xMin = vx - 5;
      xMax = vx + 5;
    }
  } else {
    return null;
  }

  // Sample curve
  const sampleCount = 120;
  const points: Array<{ x: number; y: number }> = [];
  let yMin = Infinity;
  let yMax = -Infinity;

  for (let i = 0; i <= sampleCount; i++) {
    const x = xMin + ((xMax - xMin) * i) / sampleCount;
    const y = evalFn(x);
    if (Number.isFinite(y)) {
      points.push({ x, y });
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
    }
  }

  // Ensure y = 0 axis is visible for intercept clarity
  yMin = Math.min(yMin, -1);
  yMax = Math.max(yMax, 1);
  const yPad = (yMax - yMin) * 0.14;
  yMin -= yPad;
  yMax += yPad;

  const mapX = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (width - pad * 2);
  const mapY = (y: number) => height - pad - ((y - yMin) / (yMax - yMin)) * (height - pad * 2);

  const pathData = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(pt.x).toFixed(2)} ${mapY(pt.y).toFixed(2)}`)
    .join(' ');

  const xAxisY = mapY(0);
  const yAxisX = mapX(0);
  const showYAxis = yAxisX >= pad && yAxisX <= width - pad;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
        <span className="font-medium text-slate-800">
          Graph of y ={' '}
          {kind === 'linear' && linear
            ? `${formatNumber(linear.slope)}${variable} ${linear.intercept >= 0 ? '+' : '−'} ${formatNumber(Math.abs(linear.intercept))}`
            : quadratic
            ? `${formatNumber(quadratic.a)}${variable}² ${quadratic.b >= 0 ? '+' : '−'} ${formatNumber(Math.abs(quadratic.b))}${variable} ${quadratic.c >= 0 ? '+' : '−'} ${formatNumber(Math.abs(quadratic.c))}`
            : ''}
        </span>
        <span>{roots.length > 0 ? 'Intercept(s) marked' : 'No real intercepts'}</span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full rounded-lg bg-white border border-slate-200"
        role="img"
        aria-label={`Coordinate graph for the ${kind} equation`}
      >
        {/* Subtle horizontal reference grid */}
        {[0.25, 0.5, 0.75].map((t) => {
          const gy = pad + t * (height - pad * 2);
          return (
            <line
              key={`h-${t}`}
              x1={pad}
              x2={width - pad}
              y1={gy}
              y2={gy}
              stroke="#e2e8f0"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          );
        })}

        {/* Vertical axis */}
        {showYAxis && (
          <line
            x1={yAxisX}
            x2={yAxisX}
            y1={pad - 8}
            y2={height - pad + 8}
            stroke="#94a3b8"
            strokeWidth="1.25"
          />
        )}

        {/* Horizontal axis (y = 0) */}
        <line
          x1={pad - 8}
          x2={width - pad + 8}
          y1={xAxisY}
          y2={xAxisY}
          stroke="#64748b"
          strokeWidth="1.5"
        />

        {/* Axis labels */}
        <text x={width - pad + 12} y={xAxisY + 4} fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">
          {variable}
        </text>
        {showYAxis && (
          <text x={yAxisX + 6} y={pad - 10} fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">
            y
          </text>
        )}

        {/* Function curve */}
        <path
          d={pathData}
          fill="none"
          stroke="#0284c7"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Quadratic vertex marker */}
        {kind === 'quadratic' && quadratic && (
          <g>
            <circle
              cx={mapX(quadratic.vertex.x)}
              cy={mapY(quadratic.vertex.y)}
              r="3.5"
              fill="#64748b"
            />
          </g>
        )}

        {/* Root markers */}
        {roots.map((r) => {
          const cx = mapX(r);
          const cy = xAxisY;
          return (
            <g key={`root-${r}`}>
              <circle cx={cx} cy={cy} r="5.5" fill="#059669" stroke="#ffffff" strokeWidth="2" />
              <text
                x={cx}
                y={cy < height / 2 ? cy - 11 : cy + 19}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#065f46"
                fontFamily="IBM Plex Mono, monospace"
              >
                {variable}={formatNumber(r)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
