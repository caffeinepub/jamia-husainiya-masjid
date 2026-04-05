import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { useGetPrayerTimesForDate } from "../../hooks/useQueries";
import {
  DEFAULT_PRAYER_TIMES,
  PRAYER_NAMES,
  getTodayDateString,
} from "../../utils/prayerUtils";

const PRAYER_ORDER = [
  "fajr",
  "dhuhr",
  "asr",
  "maghrib",
  "isha",
  "jumuah",
] as const;
type PrayerKey = (typeof PRAYER_ORDER)[number];

export default function NamazTab() {
  const todayDate = getTodayDateString();
  const { data: todayTimes, isLoading } = useGetPrayerTimesForDate(todayDate);
  const activeTimes = todayTimes ?? DEFAULT_PRAYER_TIMES;
  const isJumuah = new Date().getDay() === 5;

  const displayedPrayers: PrayerKey[] = isJumuah
    ? ["fajr", "jumuah", "asr", "maghrib", "isha"]
    : ["fajr", "dhuhr", "asr", "maghrib", "isha"];

  return (
    <div className="flex flex-col" data-ocid="namaz.page">
      {/* Header Banner */}
      <div
        className="px-5 py-5"
        style={{
          background: "linear-gradient(135deg, #0F5B3A 0%, #1E7A4B 100%)",
        }}
      >
        <div className="text-white font-bold" style={{ fontSize: 20 }}>
          Prayer Times
        </div>
        <div
          className="text-white"
          style={{
            fontFamily: "Arial, sans-serif",
            fontSize: 16,
            direction: "rtl",
            opacity: 0.9,
            marginTop: 2,
          }}
        >
          اوقات نماز
        </div>
        <div
          className="text-xs mt-2"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          {new Date().toLocaleDateString("en-PK", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Prayer List */}
      <div className="px-4 py-4 flex flex-col gap-3" data-ocid="namaz.list">
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              <Skeleton
                // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
                key={i}
                className="h-16 w-full rounded-xl"
                data-ocid="namaz.loading_state"
              />
            ))
          : displayedPrayers.map((prayerKey, index) => {
              const names = PRAYER_NAMES[prayerKey];
              const time = activeTimes[prayerKey];
              const isJumuahRow = prayerKey === "jumuah";

              return (
                <motion.div
                  key={prayerKey}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.07 }}
                  data-ocid={`namaz.item.${index + 1}`}
                  className="flex items-center justify-between rounded-xl px-4 py-3 bg-white card-shadow"
                  style={{
                    border: isJumuahRow
                      ? "2px solid #C8A24A"
                      : "1px solid #eee",
                    background: isJumuahRow ? "#FFFBF0" : "white",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="rounded-full flex items-center justify-center text-white font-bold"
                      style={{
                        width: 36,
                        height: 36,
                        background: isJumuahRow
                          ? "linear-gradient(135deg, #C8A24A, #D2B15A)"
                          : "#0F5B3A",
                        fontSize: 13,
                      }}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="font-bold"
                          style={{ fontSize: 16, color: "#1A1A1A" }}
                        >
                          {names.english}
                        </span>
                        {isJumuahRow && (
                          <Badge
                            style={{
                              background: "#C8A24A",
                              color: "white",
                              fontSize: 9,
                              padding: "1px 6px",
                            }}
                          >
                            Friday Only
                          </Badge>
                        )}
                      </div>
                      <div
                        style={{
                          fontFamily: "Arial, sans-serif",
                          fontSize: 14,
                          color: "#666",
                          direction: "rtl",
                        }}
                      >
                        {names.arabic}
                      </div>
                    </div>
                  </div>
                  <div
                    className="font-bold"
                    style={{
                      fontSize: 17,
                      color: isJumuahRow ? "#C8A24A" : "#0F5B3A",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {time}
                  </div>
                </motion.div>
              );
            })}

        {/* Jumu'ah info (non-Friday days) */}
        {!isJumuah && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="rounded-xl px-4 py-3 flex items-center gap-3"
            style={{ background: "#FFFBF0", border: "1px dashed #C8A24A" }}
          >
            <span style={{ fontSize: 20 }}>🕌</span>
            <div>
              <div
                className="font-semibold text-sm"
                style={{ color: "#C8A24A" }}
              >
                Jumu&apos;ah (Friday Prayer)
              </div>
              <div className="text-xs text-gray-500">
                Every Friday at {activeTimes.jumuah} •{" "}
                <span
                  style={{ fontFamily: "Arial, sans-serif", direction: "rtl" }}
                >
                  الجمعة
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
