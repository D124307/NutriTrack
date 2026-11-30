import { DayHistory, Entry, Food, Profile } from "@/types/food";

export const targets = { kcal: 2000, protein: 80, water: 8 };

export const waterToday = 5;

export const foods: Food[] = [
  { id: "f1", name: "Nasi putih", unit: "porsi", kcal: 204, protein: 4, carbs: 44, fat: 0.4 },
  { id: "f2", name: "Ayam goreng", unit: "potong", kcal: 260, protein: 22, carbs: 8, fat: 16 },
  { id: "f3", name: "Telur rebus", unit: "butir", kcal: 78, protein: 6, carbs: 0.6, fat: 5 },
  { id: "f4", name: "Salad sayur", unit: "porsi", kcal: 90, protein: 3, carbs: 12, fat: 4 },
  { id: "f5", name: "Pisang", unit: "buah", kcal: 105, protein: 1, carbs: 27, fat: 0.4 },
];

export const todayEntries: Entry[] = [
  { id: "e1", foodName: "Nasi putih", portion: 1, kcal: 204, protein: 4, carbs: 44, fat: 0.4, time: "07:30" },
  { id: "e2", foodName: "Telur rebus", portion: 2, kcal: 156, protein: 12, carbs: 1.2, fat: 10, time: "07:30" },
  { id: "e3", foodName: "Ayam goreng", portion: 2, kcal: 520, protein: 44, carbs: 16, fat: 32, time: "12:15" },
  { id: "e4", foodName: "Pisang", portion: 1, kcal: 105, protein: 1, carbs: 27, fat: 0.4, time: "15:00" },
];

// Riwayat 7 hari terakhir, diurutkan dari yang terbaru
export const weeklyHistory: DayHistory[] = [
  { id: "d7", day: "Kamis", date: "8 Okt", kcal: 985, protein: 61, water: 5, entries: 4, isToday: true },
  { id: "d6", day: "Rabu", date: "7 Okt", kcal: 1850, protein: 72, water: 8, entries: 6 },
  { id: "d5", day: "Selasa", date: "6 Okt", kcal: 2100, protein: 85, water: 7, entries: 7 },
  { id: "d4", day: "Senin", date: "5 Okt", kcal: 1720, protein: 64, water: 6, entries: 5 },
  { id: "d3", day: "Minggu", date: "4 Okt", kcal: 1960, protein: 78, water: 8, entries: 6 },
  { id: "d2", day: "Sabtu", date: "3 Okt", kcal: 2230, protein: 90, water: 7, entries: 8 },
  { id: "d1", day: "Jumat", date: "2 Okt", kcal: 1540, protein: 55, water: 4, entries: 4 },
];

export const profile: Profile = {
  name: "Nama Pengguna",
  height: 170,
  weight: 65,
  goal: "Menjaga berat badan",
};