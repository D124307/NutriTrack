type Props = {
  carbs: number;
  protein: number;
  fat: number;
};

const WIDTH = 240;
const HEIGHT = 110;
const MAX_RADIUS = 44;
const OVERLAP = 0.55;

export default function MacroBubbles({ carbs, protein, fat }: Props) {
  const total = carbs + protein + fat;

  if (total <= 0) {
    return <p className="text-sm text-muted">Belum ada data makro hari ini.</p>;
  }

  const items = [
    { key: "carbs", label: "Karbohidrat", grams: carbs, fill: "fill-chart-1", dot: "bg-chart-1" },
    { key: "protein", label: "Protein", grams: protein, fill: "fill-chart-2", dot: "bg-chart-2" },
    { key: "fat", label: "Lemak", grams: fat, fill: "fill-chart-3", dot: "bg-chart-3" },
  ].map((item) => ({ ...item, share: item.grams / total }));

  const maxShare = Math.max(...items.map((i) => i.share));

  let cursor = 0;
  const circles = items.map((item) => {
    const r = Math.max(12, MAX_RADIUS * Math.sqrt(item.share / maxShare));
    const cx = cursor + r;
    cursor = cx + r * OVERLAP;
    return { ...item, r, cx };
  });

  const last = circles[circles.length - 1];
  const groupWidth = last.cx + last.r;
  const offsetX = (WIDTH - groupWidth) / 2;

  const ringkasan = items
    .map((i) => `${i.label} ${Math.round(i.share * 100)} persen`)
    .join(", ");

  return (
    <div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Komposisi makro hari ini: ${ringkasan}`}
        className="h-auto w-full"
      >
        <g transform={`translate(${offsetX} 0)`}>
          {circles.map((c) => (
            <g key={c.key}>
              <circle cx={c.cx} cy={HEIGHT / 2} r={c.r} fillOpacity={0.92} className={c.fill} />
              <text
                x={c.cx}
                y={HEIGHT / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={13}
                fontWeight={700}
                aria-hidden="true"
                className="fill-white"
              >
                {Math.round(c.share * 100)}%
              </text>
            </g>
          ))}
        </g>
      </svg>

      <ul className="mt-2 space-y-1">
        {items.map((i) => (
          <li key={i.key} className="flex items-center gap-2 text-sm text-main">
            <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full ${i.dot}`} />
            {i.label} {Math.round(i.share * 100)}% ({Math.round(i.grams)} g)
          </li>
        ))}
      </ul>
    </div>
  );
}