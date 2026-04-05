import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import AdminPanel from "./components/AdminPanel";
import AppHeader from "./components/AppHeader";
import BottomNav from "./components/BottomNav";
import ContactTab from "./components/tabs/ContactTab";
import HomeTab from "./components/tabs/HomeTab";
import MapTab from "./components/tabs/MapTab";
import NamazTab from "./components/tabs/NamazTab";
import NoticeTab from "./components/tabs/NoticeTab";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useIsAdmin } from "./hooks/useQueries";

export type TabId = "home" | "namaz" | "notice" | "contact" | "map";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [adminOpen, setAdminOpen] = useState(false);
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();

  const showAdminGear = !!identity && !!isAdmin;

  return (
    <div className="flex justify-center items-stretch bg-gray-100 min-h-screen">
      <div
        className="relative flex flex-col bg-background"
        style={{ width: "100%", maxWidth: 430, minHeight: "100dvh" }}
      >
        {/* Header */}
        <AppHeader
          onAdminClick={() => setAdminOpen(true)}
          showAdminGear={showAdminGear}
        />

        {/* Scrollable Content */}
        <main
          className="flex-1 overflow-y-auto"
          style={{ paddingBottom: "80px" }}
        >
          {activeTab === "home" && <HomeTab />}
          {activeTab === "namaz" && <NamazTab />}
          {activeTab === "notice" && <NoticeTab />}
          {activeTab === "contact" && <ContactTab />}
          {activeTab === "map" && <MapTab />}
        </main>

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Admin Panel */}
        {adminOpen && <AdminPanel onClose={() => setAdminOpen(false)} />}

        <Toaster />
      </div>
    </div>
  );
}
