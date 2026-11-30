type Point = { label: string; value: number };

type Props = {
  data: Point[];
  target: number;
};

const W = 240;
const H = 120;
const PAD_X = 14;
const PAD_TOP = 14;
const PAD_BOTTOM = 22;

export default function ProteinAreaChart({ data, target }: Props) {
  if (data.length < 2) {
    return <p className="text-sm text-muted">Data belum cukup untuk menampilkan grafik.</p>;
  }

  const max = Math.max(target, ...data.map((d) => d.value)) * 1.1;
  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_TOP - PAD_BOTTOM;
  const baseY = PAD_TOP + innerH;

  const x = (i: number) => PAD_X + (i / (data.length - 1)) * innerW;
  const y = (v: number) => baseY - (v / max) * innerH;

  const points = data.map((d, i) => ({ ...d, x: x(i), y: y(d.value) }));
  const first = points[0];
  const last = points[points.length - 1];

  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L ${last.x.toFixed(1)} ${baseY} L ${first.x.toFixed(1)} ${baseY} Z`;

  const targetY = y(target);
  const ringkasan = data.map((d) => `${d.label} ${d.value} gram`).join(", ");

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Grafik area asupan protein 7 hari terakhir. ${ringkasan}. Target ${target} gram.`}
      className="h-auto w-full"
    >
      <path d={area} fillOpacity={0.85} className="fill-chart-area" />
      <path
        d={line}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
        className="fill-none stroke-chart-line"
      />

      <line
        x1={PAD_X}
        x2={W - PAD_X}
        y1={targetY}
        y2={targetY}
        strokeWidth={1}
        strokeDasharray="4 3"
        className="stroke-muted"
      />
      <text x={W - PAD_X} y={targetY - 3} textAnchor="end" fontSize={8} className="fill-muted">
        Target {target} g
      </text>

      <circle cx={last.x} cy={last.y} r={6} strokeWidth={2} className="fill-chart-sun stroke-chart-1" />
      <text x={last.x} y={last.y - 10} textAnchor="middle" fontSize={9} fontWeight={700} className="fill-main">
        {last.value} g
      </text>

      {points.map((p) => (
        <text key={p.label + p.x} x={p.x} y={H - 6} textAnchor="middle" fontSize={9} className="fill-muted">
          {p.label}
        </text>
      ))}
    </svg>
  );
}