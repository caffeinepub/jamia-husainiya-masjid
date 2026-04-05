import { Bell, Clock, Home, MapPin, Phone } from "lucide-react";
import type { TabId } from "../App";

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: Array<{
  id: TabId;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  label: string;
  arabic: string;
}> = [
  { id: "home", icon: Home, label: "Home", arabic: "الرئيسية" },
  { id: "namaz", icon: Clock, label: "Namaz", arabic: "نماز" },
  { id: "notice", icon: Bell, label: "Notice", arabic: "اطلاعات" },
  { id: "contact", icon: Phone, label: "Contact", arabic: "رابطہ" },
  { id: "map", icon: MapPin, label: "Map", arabic: "مقام" },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 bottom-nav-shadow z-30"
      style={{ maxWidth: 430, margin: "0 auto" }}
      data-ocid="nav.panel"
    >
      <div className="flex items-center justify-around px-1 py-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              type="button"
              key={tab.id}
              data-ocid={`nav.${tab.id}.tab`}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center justify-center flex-1 py-1.5 px-1 rounded-lg transition-colors"
              style={{
                color: isActive ? "#0F5B3A" : "#888",
                background: isActive ? "#E8F5E9" : "transparent",
                minWidth: 0,
              }}
            >
              <Icon size={20} color={isActive ? "#0F5B3A" : "#888"} />
              <span
                className="font-semibold"
                style={{
                  fontSize: 10,
                  lineHeight: 1.3,
                  marginTop: 2,
                  letterSpacing: 0,
                }}
              >
                {tab.label}
              </span>
              <span
                style={{
                  fontSize: 9,
                  lineHeight: 1.2,
                  fontFamily: "Arial, sans-serif",
                  direction: "rtl",
                  color: isActive ? "#0F5B3A" : "#aaa",
                }}
              >
                {tab.arabic}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
