import { Settings } from "lucide-react";

interface AppHeaderProps {
  onAdminClick: () => void;
  showAdminGear: boolean;
}

export default function AppHeader({
  onAdminClick,
  showAdminGear,
}: AppHeaderProps) {
  return (
    <header
      className="flex items-center justify-between px-4 py-3 z-20"
      style={{ background: "#0F5B3A", minHeight: 56 }}
    >
      <div className="flex items-center gap-2">
        {/* Mosque icon/crescent */}
        <span style={{ fontSize: 24 }}>🕌</span>
        <div>
          <div
            className="text-white font-bold leading-tight"
            style={{
              fontSize: 13,
              fontFamily: "'PlusJakartaSans', sans-serif",
            }}
          >
            Jamia Husainiya
          </div>
          <div
            className="text-white leading-tight"
            style={{ fontSize: 11, opacity: 0.85 }}
          >
            Masjid Margoobpur
          </div>
        </div>
      </div>

      {showAdminGear && (
        <button
          type="button"
          data-ocid="admin.open_modal_button"
          onClick={onAdminClick}
          className="text-white hover:opacity-80 transition-opacity p-1 rounded-full"
          aria-label="Open Admin Panel"
        >
          <Settings size={22} color="#C8A24A" />
        </button>
      )}
    </header>
  );
}
