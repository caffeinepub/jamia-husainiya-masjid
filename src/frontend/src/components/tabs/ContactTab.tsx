import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    labelAr: "پتہ",
    value: "Margoobpur, Pakistan",
  },
  {
    icon: Phone,
    label: "Phone",
    labelAr: "فون",
    value: "+92-XXX-XXXXXXX",
  },
  {
    icon: Mail,
    label: "Email",
    labelAr: "ای میل",
    value: "info@husainiyamasjid.com",
  },
  {
    icon: Globe,
    label: "Friday Khutba",
    labelAr: "خطبہ جمعہ",
    value: "Every Friday — 1:15 PM",
  },
];

export default function ContactTab() {
  return (
    <div className="flex flex-col" data-ocid="contact.page">
      {/* Header */}
      <div
        className="px-5 py-5"
        style={{
          background: "linear-gradient(135deg, #0F5B3A 0%, #1E7A4B 100%)",
        }}
      >
        <div className="text-white font-bold" style={{ fontSize: 20 }}>
          Contact Us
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
          رابطہ کریں
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Mosque Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl overflow-hidden card-shadow mb-4"
          data-ocid="contact.card"
        >
          {/* Mosque name banner */}
          <div
            className="px-5 py-4"
            style={{ background: "linear-gradient(135deg, #E8F5E9, #D4EDDA)" }}
          >
            <div className="flex items-center gap-3">
              <span style={{ fontSize: 36 }}>🕌</span>
              <div>
                <div
                  className="font-bold"
                  style={{ fontSize: 16, color: "#0F5B3A" }}
                >
                  Jamia Husainiya Masjid
                </div>
                <div
                  style={{
                    fontFamily: "Arial, sans-serif",
                    fontSize: 14,
                    direction: "rtl",
                    color: "#1E7A4B",
                    marginTop: 2,
                  }}
                >
                  جامعہ حسینیہ مسجد مرغوب پور
                </div>
              </div>
            </div>
          </div>

          {/* Contact details */}
          <div className="px-4 py-3 flex flex-col gap-0">
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  data-ocid={`contact.item.${i + 1}`}
                  className="flex items-start gap-3 py-3"
                  style={{
                    borderBottom:
                      i < contactItems.length - 1
                        ? "1px solid #F0F0F0"
                        : "none",
                  }}
                >
                  <div
                    className="flex items-center justify-center rounded-full flex-shrink-0"
                    style={{ width: 36, height: 36, background: "#FFF8E8" }}
                  >
                    <Icon size={17} color="#C8A24A" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: "#888" }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="text-xs"
                        style={{
                          color: "#aaa",
                          fontFamily: "Arial, sans-serif",
                          direction: "rtl",
                        }}
                      >
                        {item.labelAr}
                      </span>
                    </div>
                    <div
                      className="font-semibold mt-0.5"
                      style={{ fontSize: 14, color: "#1A1A1A" }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Prayer Time reminder */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="rounded-2xl p-4 flex items-center gap-3"
          style={{ background: "linear-gradient(135deg, #0F5B3A, #1E7A4B)" }}
          data-ocid="contact.info.card"
        >
          <span style={{ fontSize: 28 }}>📿</span>
          <div>
            <div className="text-white font-bold text-sm">
              Join us for prayers
            </div>
            <div
              className="text-white text-xs mt-0.5"
              style={{ opacity: 0.85 }}
            >
              All are welcome. Prayers 5 times daily.
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
