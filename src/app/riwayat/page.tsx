import StatCard from "@/components/StatCard";
import { targets, weeklyHistory } from "@/data/dummy";

export default function Riwayat() {
  const jumlahHari = weeklyHistory.length;
  const rataKalori =
    jumlahHari > 0 ? Math.round(weeklyHistory.reduce((sum, d) => sum + d.kcal, 0) / jumlahHari) : 0;
  const rataProtein =
    jumlahHari > 0 ? Math.round(weeklyHistory.reduce((sum, d) => sum + d.protein, 0) / jumlahHari) : 0;
  const hariTercapai = weeklyHistory.filter((d) => d.kcal >= targets.kcal).length;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Riwayat</h1>
        <p className="text-sm text-muted">Ringkasan asupan nutrisi 7 hari terakhir.</p>
      </header>

      {jumlahHari === 0 ? (
        <p className="rounded-xl border border-dashed border-line p-6 text-center text-muted">
          Belum ada riwayat. Catat makanan pertama Anda agar riwayat muncul di sini.
        </p>
      ) : (
        <>
          <section aria-labelledby="rata-rata">
            <h2 id="rata-rata" className="sr-only">Rata-rata mingguan</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <StatCard
                label="Rata-rata kalori"
                value={`${rataKalori.toLocaleString("id-ID")} kkal`}
                hint={`Target ${targets.kcal.toLocaleString("id-ID")} kkal`}
              />
              <StatCard label="Rata-rata protein" value={`${rataProtein} g`} hint={`Target ${targets.protein} g`} />
              <StatCard label="Hari mencapai target" value={`${hariTercapai} dari ${jumlahHari}`} hint="Kalori ≥ target" />
            </div>
          </section>

          <section aria-labelledby="per-hari">
            <h2 id="per-hari" className="mb-3 text-lg font-semibold">Per hari</h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {weeklyHistory.map((d) => {
                const percent = Math.min(100, Math.round((d.kcal / targets.kcal) * 100));
                return (
                  <li key={d.id} className="rounded-xl border border-line bg-card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-main">
                          {d.day}, {d.date}
                          {d.isToday && (
                            <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-text">
                              Hari ini
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-muted">{d.entries} makanan dicatat</p>
                      </div>
                      <p className="font-semibold text-accent-text">{d.kcal.toLocaleString("id-ID")} kkal</p>
                    </div>

                    <div
                      role="progressbar"
                      aria-valuenow={percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Progres kalori ${d.day}`}
                      className="mt-3 h-2 rounded-full bg-line"
                    >
                      <div className="h-2 rounded-full bg-accent" style={{ width: `${percent}%` }} />
                    </div>

                    <p className="mt-2 text-xs text-muted">
                      {percent}% dari target • Protein {d.protein} g • Air {d.water} gelas
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}