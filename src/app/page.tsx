import Link from "next/link";
import StatCard from "@/components/StatCard";
import ChartCard from "@/components/charts/ChartCard";
import MacroBubbles from "@/components/charts/MacroBubbles";
import ProteinAreaChart from "@/components/charts/ProteinAreaChart";
import WaterBarChart from "@/components/charts/WaterBarChart";
import { targets, todayEntries, waterToday, weeklyHistory } from "@/data/dummy";

export default function Beranda() {
  const totalKcal = todayEntries.reduce((sum, e) => sum + e.kcal, 0);
  const totalProtein = todayEntries.reduce((sum, e) => sum + e.protein, 0);
  const totalCarbs = todayEntries.reduce((sum, e) => sum + e.carbs, 0);
  const totalFat = todayEntries.reduce((sum, e) => sum + e.fat, 0);
  const percent = Math.min(100, Math.round((totalKcal / targets.kcal) * 100));

  const urutanHari = [...weeklyHistory].reverse();
  const dataProtein = urutanHari.map((d) => ({ label: d.day.slice(0, 3), value: d.protein }));
  const dataAir = urutanHari.map((d) => ({ label: d.day.slice(0, 3), value: d.water }));

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Hari ini</h1>
          <p className="text-sm text-muted">Pantau asupan nutrisi Anda.</p>
        </div>
        <Link
          href="/tambah"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-accent px-5 font-semibold text-on-accent hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2"
        >
          + Tambah Makanan
        </Link>
      </header>

      <section aria-labelledby="ringkasan" className="space-y-3">
        <h2 id="ringkasan" className="sr-only">Ringkasan nutrisi</h2>
        <div className="rounded-xl bg-accent p-5 text-on-accent">
          <p className="text-3xl font-bold">{totalKcal.toLocaleString("id-ID")} kkal</p>
          <p className="text-sm">dari target {targets.kcal.toLocaleString("id-ID")} kkal</p>
          <div
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres kalori harian"
            className="mt-3 h-2 rounded-full bg-track"
          >
            <div className="h-2 rounded-full bg-on-accent" style={{ width: `${percent}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <StatCard label="Protein" value={`${totalProtein} g`} hint={`Target ${targets.protein} g`} />
          <StatCard label="Air" value={`${waterToday} gelas`} hint={`Target ${targets.water} gelas`} />
          <StatCard label="Makanan dicatat" value={`${todayEntries.length}`} />
        </div>
      </section>

      <section aria-labelledby="statistik">
        <h2 id="statistik" className="mb-3 text-lg font-semibold">Statistik</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          <ChartCard
            title="Komposisi makro"
            description="Perbandingan karbohidrat, protein, dan lemak hari ini."
          >
            <MacroBubbles carbs={totalCarbs} protein={totalProtein} fat={totalFat} />
          </ChartCard>

          <ChartCard
            title="Tren protein"
            description={`Hari ini ${totalProtein} g dari target ${targets.protein} g.`}
          >
            <ProteinAreaChart data={dataProtein} target={targets.protein} />
          </ChartCard>

          <ChartCard
            title="Target hidrasi"
            description={`Hari ini ${waterToday} dari ${targets.water} gelas.`}
          >
            <WaterBarChart data={dataAir} target={targets.water} />
          </ChartCard>
        </div>
      </section>

      <section aria-labelledby="catatan">
        <h2 id="catatan" className="mb-3 text-lg font-semibold">Catatan hari ini</h2>
        {todayEntries.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line p-6 text-center text-muted">
            Belum ada makanan dicatat. Mulai dengan menekan "Tambah Makanan".
          </p>
        ) : (
          <ul className="divide-y divide-line rounded-xl border border-line bg-card">
            {todayEntries.map((e) => (
              <li key={e.id} className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium text-main">{e.foodName}</p>
                  <p className="text-sm text-muted">{e.portion} porsi • {e.time}</p>
                </div>
                <p className="font-semibold text-accent-text">{e.kcal} kkal</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}