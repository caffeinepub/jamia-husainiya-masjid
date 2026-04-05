import { Skeleton } from "@/components/ui/skeleton";
import { Bell } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllNotices } from "../../hooks/useQueries";

export default function NoticeTab() {
  const { data: notices, isLoading } = useGetAllNotices();

  return (
    <div className="flex flex-col" data-ocid="notice.page">
      {/* Header */}
      <div
        className="px-5 py-5"
        style={{
          background: "linear-gradient(135deg, #0F5B3A 0%, #1E7A4B 100%)",
        }}
      >
        <div className="text-white font-bold" style={{ fontSize: 20 }}>
          Notices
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
          اطلاعات
        </div>
      </div>

      <div className="px-4 py-4 flex flex-col gap-3" data-ocid="notice.list">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton
              // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
              key={i}
              className="h-24 w-full rounded-xl"
              data-ocid="notice.loading_state"
            />
          ))
        ) : !notices || notices.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="notice.empty_state"
          >
            <Bell size={48} color="#ccc" />
            <div className="text-gray-400 font-semibold mt-3">
              No announcements at this time.
            </div>
            <div
              className="text-gray-400 mt-1"
              style={{
                fontFamily: "Arial, sans-serif",
                direction: "rtl",
                fontSize: 14,
              }}
            >
              ابھی کوئی اعلان نہیں ہے
            </div>
          </motion.div>
        ) : (
          notices.map((notice, index) => (
            <motion.div
              key={notice.id.toString()}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.08 }}
              data-ocid={`notice.item.${index + 1}`}
              className="bg-white rounded-xl p-4 card-shadow"
              style={{ border: "1px solid #eee" }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex items-center justify-center rounded-full flex-shrink-0 mt-0.5"
                  style={{ width: 36, height: 36, background: "#E8F5E9" }}
                >
                  <Bell size={16} color="#0F5B3A" />
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className="font-bold"
                    style={{ fontSize: 15, color: "#1A1A1A" }}
                  >
                    {notice.title}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {notice.date}
                  </div>
                  <div className="text-sm text-gray-600 mt-2 leading-relaxed">
                    {notice.body}
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
