export type Food = {
  id: string;
  name: string;
  unit: string;      // satuan porsi, misalnya "porsi" atau "butir"
  kcal: number;      // kalori per 1 satuan
  protein: number;   // gram per 1 satuan
  carbs: number;
  fat: number;
};

export type Entry = {
  id: string;
  foodName: string;
  portion: number;
  kcal: number;
  protein: number;
  carbs: number;     // gram, total untuk entri ini
  fat: number;       // gram, total untuk entri ini
  time: string;
};

export type DayHistory = {
  id: string;
  day: string;        // nama hari, misalnya "Kamis"
  date: string;       // tanggal tampil, misalnya "8 Okt"
  kcal: number;       // total kalori hari itu
  protein: number;    // total protein (gram)
  water: number;      // jumlah gelas air
  entries: number;    // jumlah makanan yang dicatat
  isToday?: boolean;  // penanda hari ini (opsional)
};

export type Profile = {
  name: string;
  height: number;     // cm
  weight: number;     // kg
  goal: string;
};