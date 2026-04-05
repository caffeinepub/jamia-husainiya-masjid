import { MapPin, Navigation } from "lucide-react";
import { motion } from "motion/react";

export default function MapTab() {
  return (
    <div className="flex flex-col" data-ocid="map.page">
      {/* Header */}
      <div
        className="px-5 py-5"
        style={{
          background: "linear-gradient(135deg, #0F5B3A 0%, #1E7A4B 100%)",
        }}
      >
        <div className="text-white font-bold" style={{ fontSize: 20 }}>
          Location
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
          مقام
        </div>
      </div>

      <div className="px-4 py-4 flex flex-col gap-4">
        {/* Map embed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl overflow-hidden card-shadow"
          style={{ height: 300 }}
          data-ocid="map.canvas_target"
        >
          <iframe
            title="Masjid Location"
            src="https://maps.google.com/maps?q=Margoobpur,Pakistan&output=embed"
            width="100%"
            height="300"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        {/* Address card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-white rounded-2xl p-4 card-shadow"
          data-ocid="map.card"
        >
          <div className="flex items-start gap-3">
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0"
              style={{ width: 40, height: 40, background: "#E8F5E9" }}
            >
              <MapPin size={20} color="#0F5B3A" />
            </div>
            <div className="flex-1">
              <div
                className="font-bold"
                style={{ fontSize: 15, color: "#1A1A1A" }}
              >
                Jamia Husainiya Masjid Margoobpur
              </div>
              <div className="text-sm text-gray-500 mt-0.5">
                Margoobpur, Pakistan
              </div>
              <div
                className="text-sm mt-1"
                style={{
                  fontFamily: "Arial, sans-serif",
                  direction: "rtl",
                  color: "#666",
                  textAlign: "right",
                }}
              >
                جامعہ حسینیہ مسجد مرغوب پور
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation hint */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="rounded-2xl p-4 flex items-center gap-3"
          style={{ background: "#FFFBF0", border: "1px solid #C8A24A" }}
        >
          <Navigation size={20} color="#C8A24A" />
          <div className="text-sm" style={{ color: "#4A4A4A" }}>
            Tap the map above to open in Google Maps for turn-by-turn
            navigation.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
