"use client";

import { useState } from "react";
import FormField from "@/components/FormField";
import StatCard from "@/components/StatCard";
import { targets as initialTargets, waterToday } from "@/data/dummy";

type Key = "kcal" | "protein" | "water";
type Errors = Partial<Record<Key, string>>;

const fields: { key: Key; label: string; name: string; unit: string; max: number; hint: string }[] = [
  { key: "kcal", label: "Target kalori harian", name: "kalori", unit: "kkal", max: 10000, hint: "Total kalori yang ingin dicapai per hari." },
  { key: "protein", label: "Target protein harian", name: "protein", unit: "gram", max: 500, hint: "Jumlah protein yang ingin dicapai per hari." },
  { key: "water", label: "Target air harian", name: "air", unit: "gelas", max: 20, hint: "Satu gelas sekitar 250 ml." },
];

export default function Target() {
  const [current, setCurrent] = useState(initialTargets);
  const [form, setForm] = useState({
    kcal: String(initialTargets.kcal),
    protein: String(initialTargets.protein),
    water: String(initialTargets.water),
  });
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  function handleChange(key: Key, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};

    for (const f of fields) {
      const value = Number(form[f.key]);
      if (form[f.key].trim() === "" || !Number.isInteger(value) || value < 1 || value > f.max) {
        next[f.key] = `Target ${f.name} harus berupa angka bulat antara 1 dan ${f.max}.`;
      }
    }

    setErrors(next);
    if (Object.keys(next).length > 0) {
      setSuccess(false);
      return;
    }

    // Prototipe: target baru hanya tersimpan di state halaman ini
    setCurrent({
      kcal: Number(form.kcal),
      protein: Number(form.protein),
      water: Number(form.water),
    });
    setSuccess(true);
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Target</h1>
        <p className="text-sm text-muted">Atur target kalori, protein, dan air harian Anda.</p>
      </header>

      <section aria-labelledby="target-saat-ini">
        <h2 id="target-saat-ini" className="sr-only">Target saat ini</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <StatCard label="Kalori" value={`${current.kcal.toLocaleString("id-ID")} kkal`} hint="Target harian" />
          <StatCard label="Protein" value={`${current.protein} g`} hint="Target harian" />
          <StatCard label="Air" value={`${current.water} gelas`} hint="Target harian" />
        </div>
      </section>

      <section aria-labelledby="ubah-target" className="rounded-xl border border-line bg-card p-4 md:p-6">
        <h2 id="ubah-target" className="mb-4 text-lg font-semibold">Ubah target</h2>

        {success && (
          <div role="status" className="mb-4 rounded-lg border border-ok-line bg-ok-bg p-4 text-ok-text">
            Target berhasil disimpan.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {fields.map((f) => (
            <FormField
              key={f.key}
              id={f.key}
              label={f.label}
              unit={f.unit}
              hint={f.hint}
              error={errors[f.key]}
              type="number"
              inputMode="numeric"
              value={form[f.key]}
              onChange={(e) => handleChange(f.key, e.target.value)}
            />
          ))}

          <button
            type="submit"
            className="min-h-[44px] w-full rounded-lg bg-accent px-5 font-semibold text-on-accent hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 sm:w-auto"
          >
            Simpan target
          </button>
        </form>
      </section>

      
    </div>
  );
}