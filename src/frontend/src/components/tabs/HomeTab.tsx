import { Skeleton } from "@/components/ui/skeleton";
import { Clock } from "lucide-react";
import { motion } from "motion/react";
import { useGetPrayerTimesForDate } from "../../hooks/useQueries";
import {
  DEFAULT_PRAYER_TIMES,
  getNextPrayer,
  getTodayDateString,
} from "../../utils/prayerUtils";

export default function HomeTab() {
  const todayDate = getTodayDateString();
  const { data: todayTimes, isLoading } = useGetPrayerTimesForDate(todayDate);

  const activeTimes = todayTimes ?? DEFAULT_PRAYER_TIMES;
  const nextPrayer = getNextPrayer(activeTimes);

  return (
    <div className="flex flex-col" data-ocid="home.page">
      {/* Hero Section */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #0F5B3A 0%, #0B4A30 60%, #083820 100%)",
          minHeight: 260,
        }}
      >
        {/* Background pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url('/assets/generated/mosque-pattern-bg.dim_430x200.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex flex-col items-center px-6 pt-8 pb-6"
        >
          {/* Bismillah */}
          <div
            className="text-white text-center mb-3"
            style={{
              fontFamily: "'Scheherazade New', 'Arial', 'Amiri', sans-serif",
              fontSize: 26,
              lineHeight: 1.6,
              direction: "rtl",
              textShadow: "0 2px 8px rgba(0,0,0,0.3)",
              letterSpacing: 1,
            }}
          >
            بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ
          </div>

          {/* Gold divider */}
          <div
            className="mb-3"
            style={{
              width: 60,
              height: 2,
              background: "#C8A24A",
              borderRadius: 2,
            }}
          />

          {/* Assalamu Alaikum */}
          <div className="text-center mb-1">
            <div
              className="text-white font-bold"
              style={{ fontSize: 18, letterSpacing: 0.5 }}
            >
              Assalamu Alaikum
            </div>
            <div
              className="text-white"
              style={{
                fontFamily: "'Scheherazade New', 'Arial', sans-serif",
                fontSize: 18,
                direction: "rtl",
                opacity: 0.9,
                marginTop: 2,
              }}
            >
              وَعَلَيْكُمُ السَّلَام
            </div>
          </div>

          {/* Welcome message */}
          <div
            className="text-center mt-3"
            style={{
              color: "rgba(255,255,255,0.82)",
              fontSize: 12.5,
              lineHeight: 1.7,
              maxWidth: 320,
            }}
          >
            Welcome to Jamia Husainiya Masjid Margoobpur. May Allah bless you
            and your family. Join us for daily prayers, Friday Khutba, and
            community events.
          </div>
        </motion.div>
      </div>

      {/* Next Prayer Card */}
      <div className="px-4 -mt-6 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl p-4 prayer-card-shadow"
          data-ocid="home.prayer.card"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center rounded-full"
                style={{ width: 44, height: 44, background: "#E8F5E9" }}
              >
                <Clock size={22} color="#0F5B3A" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 11,
                    color: "#888",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: 0.8,
                  }}
                >
                  Next Prayer
                </div>
                {isLoading ? (
                  <Skeleton
                    className="h-5 w-32 mt-1"
                    data-ocid="home.loading_state"
                  />
                ) : (
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className="font-bold"
                      style={{ fontSize: 18, color: "#0F5B3A" }}
                    >
                      {nextPrayer.english}
                    </span>
                    <span
                      style={{
                        fontFamily: "Arial, sans-serif",
                        fontSize: 16,
                        color: "#555",
                        direction: "rtl",
                      }}
                    >
                      {nextPrayer.arabic}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div
              className="font-bold"
              style={{
                fontSize: 22,
                color: "#C8A24A",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {isLoading ? "--:--" : nextPrayer.time}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Info Cards */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="grid grid-cols-2 gap-3 px-4 mt-4"
      >
        <div
          className="rounded-xl p-4 flex flex-col items-center gap-2 card-shadow bg-white"
          data-ocid="home.friday.card"
        >
          <span style={{ fontSize: 28 }}>🕌</span>
          <div className="text-center">
            <div className="font-bold text-sm" style={{ color: "#0F5B3A" }}>
              Friday Khutba
            </div>
            <div
              style={{
                fontSize: 12,
                color: "#666",
                fontFamily: "Arial, sans-serif",
                direction: "rtl",
                marginTop: 2,
              }}
            >
              خطبہ جمعہ
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Every Friday 1:15 PM
            </div>
          </div>
        </div>

        <div
          className="rounded-xl p-4 flex flex-col items-center gap-2 card-shadow bg-white"
          data-ocid="home.prayers.card"
        >
          <span style={{ fontSize: 28 }}>📿</span>
          <div className="text-center">
            <div className="font-bold text-sm" style={{ color: "#0F5B3A" }}>
              Daily Prayers
            </div>
            <div
              style={{
                fontSize: 12,
                color: "#666",
                fontFamily: "Arial, sans-serif",
                direction: "rtl",
                marginTop: 2,
              }}
            >
              روزانہ نماز
            </div>
            <div className="text-xs text-gray-500 mt-1">5 times a day</div>
          </div>
        </div>
      </motion.div>

      {/* Community Events teaser */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="mx-4 mt-3 mb-4 rounded-xl overflow-hidden card-shadow"
      >
        <div
          className="flex items-center gap-3 p-4 bg-white"
          data-ocid="home.community.card"
        >
          <div
            className="flex items-center justify-center rounded-xl flex-shrink-0"
            style={{
              width: 48,
              height: 48,
              background: "linear-gradient(135deg, #C8A24A, #D2B15A)",
            }}
          >
            <span style={{ fontSize: 24 }}>📅</span>
          </div>
          <div>
            <div className="font-bold text-sm" style={{ color: "#1A1A1A" }}>
              Community Events
            </div>
            <div className="text-xs text-gray-500 mt-0.5">
              Stay updated with mosque announcements and events
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <div className="text-center py-4 text-xs text-gray-400">
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-600 transition-colors"
        >
          Built with ❤️ using caffeine.ai
        </a>
      </div>
    </div>
  );
}
