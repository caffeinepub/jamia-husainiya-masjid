import type { PrayerTimes } from "../backend.d";

export const DEFAULT_PRAYER_TIMES: PrayerTimes = {
  date: "",
  fajr: "5:00 AM",
  dhuhr: "1:00 PM",
  asr: "4:30 PM",
  maghrib: "7:15 PM",
  isha: "8:30 PM",
  jumuah: "1:15 PM",
};

export const PRAYER_NAMES: Record<string, { english: string; arabic: string }> =
  {
    fajr: { english: "Fajr", arabic: "الفجر" },
    dhuhr: { english: "Dhuhr", arabic: "الظهر" },
    asr: { english: "Asr", arabic: "العصر" },
    maghrib: { english: "Maghrib", arabic: "المغرب" },
    isha: { english: "Isha", arabic: "العشاء" },
    jumuah: { english: "Jumu'ah", arabic: "الجمعة" },
  };

function parseTime(timeStr: string): number {
  const match = timeStr.match(/^(\d+):(\d+)\s*(AM|PM)$/i);
  if (!match) return 0;
  let hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function getNextPrayer(times: PrayerTimes): {
  key: string;
  english: string;
  arabic: string;
  time: string;
} {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const isJumuah = now.getDay() === 5;

  const prayers: Array<{ key: string; time: string }> = [
    { key: "fajr", time: times.fajr },
    { key: "dhuhr", time: times.dhuhr },
    { key: "asr", time: times.asr },
    { key: "maghrib", time: times.maghrib },
    { key: "isha", time: times.isha },
  ];

  if (isJumuah) {
    const jumuahMinutes = parseTime(times.jumuah);
    const dhuhrMinutes = parseTime(times.dhuhr);
    // Replace dhuhr with jumuah on Friday
    const idx = prayers.findIndex((p) => p.key === "dhuhr");
    if (idx !== -1 && jumuahMinutes > 0) {
      prayers[idx] = { key: "jumuah", time: times.jumuah };
    }
    void dhuhrMinutes;
  }

  for (const prayer of prayers) {
    const prayerMinutes = parseTime(prayer.time);
    if (currentMinutes < prayerMinutes) {
      return {
        key: prayer.key,
        english: PRAYER_NAMES[prayer.key]?.english ?? prayer.key,
        arabic: PRAYER_NAMES[prayer.key]?.arabic ?? "",
        time: prayer.time,
      };
    }
  }

  // After Isha: show Fajr (next day)
  return {
    key: "fajr",
    english: PRAYER_NAMES.fajr.english,
    arabic: PRAYER_NAMES.fajr.arabic,
    time: times.fajr,
  };
}

export function getTodayDateString(): string {
  const today = new Date();
  return today.toISOString().split("T")[0];
}
