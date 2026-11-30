import { ReactNode } from "react";

type Props = {
  title: string;
  description: string;
  children: ReactNode;
};

export default function ChartCard({ title, description, children }: Props) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-card p-3">
      <div className="rounded-lg bg-chart-soft p-3">{children}</div>
      <h3 className="mt-3 font-semibold text-main">{title}</h3>
      <p className="text-sm text-muted">{description}</p>
    </article>
  );
}