"use client";

import { useState } from "react";
import FormField from "@/components/FormField";
import StatCard from "@/components/StatCard";
import { profile as initialProfile } from "@/data/dummy";

type Errors = { name?: string; height?: string; weight?: string };

const goals = ["Menjaga berat badan", "Menurunkan berat badan", "Menambah berat badan"];

export default function Profil() {
  const [current, setCurrent] = useState(initialProfile);
  const [name, setName] = useState(initialProfile.name);
  const [height, setHeight] = useState(String(initialProfile.height));
  const [weight, setWeight] = useState(String(initialProfile.weight));
  const [goal, setGoal] = useState(initialProfile.goal);
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    const h = Number(height);
    const w = Number(weight);

    if (name.trim() === "") {
      next.name = "Nama tidak boleh kosong.";
    }
    if (height.trim() === "" || Number.isNaN(h) || h < 100 || h > 250) {
      next.height = "Tinggi badan harus berupa angka antara 100 dan 250 cm.";
    }
    if (weight.trim() === "" || Number.isNaN(w) || w < 30 || w > 300) {
      next.weight = "Berat badan harus berupa angka antara 30 dan 300 kg.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) {
      setSuccess(false);
      return;
    }

    // Prototipe: perubahan hanya tersimpan di state halaman ini
    setCurrent({ name: name.trim(), height: h, weight: w, goal });
    setSuccess(true);
  }

  const inisial = current.name.trim().charAt(0).toUpperCase();

  return (
    <div className="space-y-6">
      <header className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-2xl font-bold text-on-accent"
        >
          {inisial}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{current.name}</h1>
          <p className="text-sm text-muted">Tujuan: {current.goal}</p>
        </div>
      </header>

      <section aria-labelledby="data-tubuh">
        <h2 id="data-tubuh" className="sr-only">Data tubuh</h2>
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Tinggi badan" value={`${current.height} cm`} />
          <StatCard label="Berat badan" value={`${current.weight} kg`} />
        </div>
      </section>

      <section aria-labelledby="ubah-profil" className="rounded-xl border border-line bg-card p-4 md:p-6">
        <h2 id="ubah-profil" className="mb-4 text-lg font-semibold">Ubah profil</h2>

        {success && (
          <div role="status" className="mb-4 rounded-lg border border-ok-line bg-ok-bg p-4 text-ok-text">
            Profil berhasil disimpan.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <FormField
            id="name"
            label="Nama"
            error={errors.name}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="height"
              label="Tinggi badan"
              unit="cm"
              error={errors.height}
              type="number"
              inputMode="numeric"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
            <FormField
              id="weight"
              label="Berat badan"
              unit="kg"
              error={errors.weight}
              type="number"
              inputMode="decimal"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="goal" className="mb-1 block font-medium">Tujuan</label>
            <select
              id="goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-field-line bg-card px-3 text-main"
            >
              {goals.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="min-h-[44px] w-full rounded-lg bg-accent px-5 font-semibold text-on-accent hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 sm:w-auto"
          >
            Simpan profil
          </button>
        </form>
      </section>
    </div>
  );
}