type Props = {
  label: string;
  value: string;
  hint?: string;
};

export default function StatCard({ label, value, hint }: Props) {
  return (
    <div className="rounded-xl border border-line bg-card p-4">
      <p className="text-2xl font-bold text-accent-text">{value}</p>
      <p className="text-sm text-main">{label}</p>
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
}