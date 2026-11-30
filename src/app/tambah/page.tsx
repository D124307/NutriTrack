"use client";

import { useState } from "react";
import Link from "next/link";
import { foods } from "@/data/dummy";

export default function TambahMakanan() {
  const [query, setQuery] = useState("");
  const [foodId, setFoodId] = useState("");
  const [portion, setPortion] = useState("1");
  const [errors, setErrors] = useState<{ food?: string; portion?: string }>({});
  const [saved, setSaved] = useState<string | null>(null);

  const kata = query.trim().toLowerCase();
  const hasilCari = kata === "" ? foods : foods.filter((f) => f.name.toLowerCase().includes(kata));

  const selected = foods.find((f) => f.id === foodId);
  // Makanan yang sudah dipilih tetap tampil walaupun tidak cocok dengan kata kunci
  const opsi =
    selected && !hasilCari.some((f) => f.id === selected.id) ? [selected, ...hasilCari] : hasilCari;

  const portionNum = Number(portion);
  const previewKcal = selected && portionNum > 0 ? Math.round(selected.kcal * portionNum) : 0;

  const infoCari =
    kata === ""
      ? `${foods.length} makanan tersedia.`
      : hasilCari.length > 0
        ? `Menampilkan ${hasilCari.length} dari ${foods.length} makanan.`
        : `Tidak ada makanan yang cocok dengan "${query.trim()}".`;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: { food?: string; portion?: string } = {};

    if (!selected) next.food = "Pilih salah satu makanan dari daftar.";
    if (!portion || Number.isNaN(portionNum) || portionNum <= 0) {
      next.portion = "Porsi harus berupa angka lebih dari 0.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) {
      setSaved(null);
      return;
    }

    // Prototipe: data belum disimpan ke server
    setSaved(`${selected!.name} (${portionNum} ${selected!.unit}) berhasil disimpan.`);
    setFoodId("");
    setPortion("1");
    setQuery("");
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Tambah Makanan</h1>
        <p className="text-sm text-muted">Cari atau pilih menu, lalu atur porsinya.</p>
      </header>

      {saved && (
        <div role="status" className="rounded-lg border border-ok-line bg-ok-bg p-4 text-ok-text">
          {saved}{" "}
          <Link href="/" className="font-semibold underline">Lihat progres</Link>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="food-search" className="mb-1 block font-medium">Cari makanan</label>
          <input
            id="food-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik nama makanan, misalnya ayam"
            aria-describedby="food-search-info"
            className="min-h-[44px] w-full rounded-lg border border-field-line bg-card px-3 text-main"
          />
          <p id="food-search-info" role="status" className="mt-1 text-xs text-muted">{infoCari}</p>
        </div>

        <div>
          <label htmlFor="food" className="mb-1 block font-medium">Makanan</label>
          <select
            id="food"
            value={foodId}
            onChange={(e) => setFoodId(e.target.value)}
            aria-invalid={!!errors.food}
            aria-describedby={errors.food ? "food-error" : undefined}
            className="min-h-[44px] w-full rounded-lg border border-field-line bg-card px-3 text-main"
          >
            <option value="">-- Pilih makanan --</option>
            {opsi.map((f) => (
              <option key={f.id} value={f.id}>{f.name} ({f.kcal} kkal/{f.unit})</option>
            ))}
          </select>
          {errors.food && <p id="food-error" role="alert" className="mt-1 text-sm text-danger">{errors.food}</p>}
        </div>

        <div>
          <label htmlFor="portion" className="mb-1 block font-medium">
            Jumlah porsi {selected ? `(${selected.unit})` : ""}
          </label>
          <input
            id="portion"
            type="number"
            inputMode="decimal"
            step="0.5"
            value={portion}
            onChange={(e) => setPortion(e.target.value)}
            aria-invalid={!!errors.portion}
            aria-describedby={errors.portion ? "portion-error" : undefined}
            className="min-h-[44px] w-full rounded-lg border border-field-line bg-card px-3 text-main"
          />
          {errors.portion && <p id="portion-error" role="alert" className="mt-1 text-sm text-danger">{errors.portion}</p>}
        </div>

        <p className="rounded-lg bg-accent-soft p-3 text-sm text-main">
          Perkiraan kalori: <strong>{previewKcal} kkal</strong>
        </p>

        <button
          type="submit"
          className="min-h-[44px] w-full rounded-lg bg-accent px-5 font-semibold text-on-accent hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2"
        >
          Simpan
        </button>
      </form>
    </div>
  );
}