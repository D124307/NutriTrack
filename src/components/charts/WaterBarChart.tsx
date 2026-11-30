type Point = { label: string; value: number };

type Props = {
  data: Point[];
  target: number;
};

const W = 240;
const H = 120;
const PAD_X = 10;
const PAD_TOP = 16;
const PAD_BOTTOM = 22;

export default function WaterBarChart({ data, target }: Props) {
  if (data.length === 0) {
    return <p className="text-sm text-muted">Belum ada data air.</p>;
  }

  const max = Math.max(target, ...data.map((d) => d.value));
  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_TOP - PAD_BOTTOM;
  const baseY = PAD_TOP + innerH;

  const slot = innerW / data.length;
  const barW = slot * 0.6;
  const targetY = baseY - (target / max) * innerH;

  const ringkasan = data.map((d) => `${d.label} ${d.value} gelas`).join(", ");

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Grafik batang jumlah gelas air 7 hari terakhir. ${ringkasan}. Target ${target} gelas.`}
        className="h-auto w-full"
      >
        {data.map((d, i) => {
          const h = (d.value / max) * innerH;
          const bx = PAD_X + i * slot + (slot - barW) / 2;
          const by = baseY - h;
          const reached = d.value >= target;

          return (
            <g key={d.label + i}>
              <rect
                x={bx}
                y={by}
                width={barW}
                height={h}
                rx={3}
                className={reached ? "fill-chart-3" : "fill-chart-1"}
              />
              <text x={bx + barW / 2} y={by - 4} textAnchor="middle" fontSize={9} fontWeight={700} className="fill-main">
                {d.value}
              </text>
              <text x={bx + barW / 2} y={H - 6} textAnchor="middle" fontSize={9} className="fill-muted">
                {d.label}
              </text>
            </g>
          );
        })}

        <line
          x1={PAD_X}
          x2={W - PAD_X}
          y1={targetY}
          y2={targetY}
          strokeWidth={1}
          strokeDasharray="4 3"
          className="stroke-muted"
        />
      </svg>

      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        <li className="flex items-center gap-2 text-sm text-main">
          <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-chart-3" />
          Target tercapai
        </li>
        <li className="flex items-center gap-2 text-sm text-main">
          <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-chart-1" />
          Belum tercapai
        </li>
      </ul>
    </div>
  );
}