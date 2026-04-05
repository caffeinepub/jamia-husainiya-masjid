import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useQueryClient } from "@tanstack/react-query";
import { Edit, Loader2, Plus, Settings, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Event, Notice, PrayerTimes } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddEvent,
  useAddNotice,
  useDeleteEvent,
  useDeleteNotice,
  useGetAllEvents,
  useGetAllNotices,
  useGetPrayerTimesForDate,
  useIsAdmin,
  useUpdateEvent,
  useUpdateNotice,
  useUpdatePrayerTimes,
} from "../hooks/useQueries";
import { DEFAULT_PRAYER_TIMES, getTodayDateString } from "../utils/prayerUtils";

interface AdminPanelProps {
  onClose: () => void;
}

export default function AdminPanel({ onClose }: AdminPanelProps) {
  const { identity, login, loginStatus, clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity;
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();

  const handleLogin = async () => {
    try {
      await login();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-50 flex flex-col bg-white"
        data-ocid="admin.modal"
      >
        {/* Admin Header */}
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ background: "#0F5B3A", minHeight: 56 }}
        >
          <div className="flex items-center gap-2">
            <Settings size={20} color="#C8A24A" />
            <span className="text-white font-bold" style={{ fontSize: 16 }}>
              Admin Panel
            </span>
          </div>
          <button
            type="button"
            data-ocid="admin.close_button"
            onClick={onClose}
            className="text-white hover:opacity-80 transition-opacity p-1"
            aria-label="Close Admin Panel"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {!isAuthenticated ? (
            <div
              className="flex flex-col items-center justify-center py-16 px-6 text-center"
              data-ocid="admin.login.section"
            >
              <span style={{ fontSize: 48 }}>🔐</span>
              <div
                className="font-bold text-lg mt-4"
                style={{ color: "#1A1A1A" }}
              >
                Login Required
              </div>
              <div className="text-sm text-gray-500 mt-2">
                Please login with Internet Identity to access the admin panel.
              </div>
              <Button
                data-ocid="admin.login.primary_button"
                onClick={handleLogin}
                disabled={loginStatus === "logging-in"}
                className="mt-6 px-8"
                style={{ background: "#0F5B3A", color: "white" }}
              >
                {loginStatus === "logging-in" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Logging
                    in...
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </div>
          ) : adminLoading ? (
            <div
              className="flex items-center justify-center py-16"
              data-ocid="admin.loading_state"
            >
              <Loader2 size={32} className="animate-spin" color="#0F5B3A" />
            </div>
          ) : !isAdmin ? (
            <div
              className="flex flex-col items-center justify-center py-16 px-6 text-center"
              data-ocid="admin.error_state"
            >
              <span style={{ fontSize: 48 }}>🚫</span>
              <div
                className="font-bold text-lg mt-4"
                style={{ color: "#C0392B" }}
              >
                Access Denied
              </div>
              <div className="text-sm text-gray-500 mt-2">
                You do not have admin privileges. Only the Imam/teachers can
                access this panel.
              </div>
              <Button
                data-ocid="admin.logout.secondary_button"
                variant="outline"
                onClick={handleLogout}
                className="mt-6"
              >
                Logout
              </Button>
            </div>
          ) : (
            <AdminContent />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function AdminContent() {
  return (
    <Tabs defaultValue="prayer" className="w-full">
      <TabsList
        className="w-full rounded-none border-b"
        style={{ background: "#F6F7F8" }}
      >
        <TabsTrigger
          data-ocid="admin.prayer.tab"
          value="prayer"
          className="flex-1 text-xs"
        >
          Prayer Times
        </TabsTrigger>
        <TabsTrigger
          data-ocid="admin.notices.tab"
          value="notices"
          className="flex-1 text-xs"
        >
          Notices
        </TabsTrigger>
        <TabsTrigger
          data-ocid="admin.events.tab"
          value="events"
          className="flex-1 text-xs"
        >
          Events
        </TabsTrigger>
      </TabsList>

      <TabsContent value="prayer" className="p-4">
        <PrayerTimesAdmin />
      </TabsContent>
      <TabsContent value="notices" className="p-4">
        <NoticesAdmin />
      </TabsContent>
      <TabsContent value="events" className="p-4">
        <EventsAdmin />
      </TabsContent>
    </Tabs>
  );
}

function PrayerTimesAdmin() {
  const todayDate = getTodayDateString();
  const { data: todayTimes } = useGetPrayerTimesForDate(todayDate);
  const activeTimes = todayTimes ?? DEFAULT_PRAYER_TIMES;
  const updateMutation = useUpdatePrayerTimes();

  const [form, setForm] = useState<Omit<PrayerTimes, "date">>({
    fajr: activeTimes.fajr,
    dhuhr: activeTimes.dhuhr,
    asr: activeTimes.asr,
    maghrib: activeTimes.maghrib,
    isha: activeTimes.isha,
    jumuah: activeTimes.jumuah,
  });

  const fields: Array<{
    key: keyof Omit<PrayerTimes, "date">;
    label: string;
    arabic: string;
  }> = [
    { key: "fajr", label: "Fajr", arabic: "الفجر" },
    { key: "dhuhr", label: "Dhuhr", arabic: "الظهر" },
    { key: "asr", label: "Asr", arabic: "العصر" },
    { key: "maghrib", label: "Maghrib", arabic: "المغرب" },
    { key: "isha", label: "Isha", arabic: "العشاء" },
    { key: "jumuah", label: "Jumu'ah (Fri)", arabic: "الجمعة" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateMutation.mutateAsync({
        date: todayDate,
        times: { ...form, date: todayDate },
      });
      toast.success("Prayer times updated!");
    } catch {
      toast.error("Failed to update prayer times.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3"
      data-ocid="admin.prayer.section"
    >
      <div className="font-bold text-sm mb-1" style={{ color: "#0F5B3A" }}>
        Update Today&apos;s Prayer Times
      </div>
      {fields.map((f) => (
        <div key={f.key} className="flex items-center gap-3">
          <div className="w-28 flex-shrink-0">
            <div className="text-sm font-semibold" style={{ color: "#1A1A1A" }}>
              {f.label}
            </div>
            <div
              className="text-xs"
              style={{ fontFamily: "Arial", direction: "rtl", color: "#888" }}
            >
              {f.arabic}
            </div>
          </div>
          <Input
            data-ocid={`admin.prayer.${f.key}.input`}
            value={form[f.key]}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, [f.key]: e.target.value }))
            }
            placeholder="e.g. 5:00 AM"
            className="flex-1"
          />
        </div>
      ))}
      <Button
        data-ocid="admin.prayer.submit_button"
        type="submit"
        disabled={updateMutation.isPending}
        style={{ background: "#0F5B3A", color: "white", marginTop: 8 }}
      >
        {updateMutation.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
          </>
        ) : (
          "Save Prayer Times"
        )}
      </Button>
    </form>
  );
}

function NoticesAdmin() {
  const { data: notices, isLoading } = useGetAllNotices();
  const addMutation = useAddNotice();
  const updateMutation = useUpdateNotice();
  const deleteMutation = useDeleteNotice();

  const [form, setForm] = useState({ title: "", body: "" });
  const [editId, setEditId] = useState<bigint | null>(null);
  const [editForm, setEditForm] = useState({ title: "", body: "" });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    try {
      await addMutation.mutateAsync(form);
      setForm({ title: "", body: "" });
      toast.success("Notice added!");
    } catch {
      toast.error("Failed to add notice.");
    }
  };

  const startEdit = (notice: Notice) => {
    setEditId(notice.id);
    setEditForm({ title: notice.title, body: notice.body });
  };

  const handleUpdate = async (id: bigint) => {
    try {
      await updateMutation.mutateAsync({ id, ...editForm });
      setEditId(null);
      toast.success("Notice updated!");
    } catch {
      toast.error("Failed to update notice.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Notice deleted.");
    } catch {
      toast.error("Failed to delete notice.");
    }
  };

  return (
    <div className="flex flex-col gap-4" data-ocid="admin.notices.section">
      {/* Add Form */}
      <form
        onSubmit={handleAdd}
        className="bg-gray-50 rounded-xl p-4 flex flex-col gap-3"
      >
        <div className="font-bold text-sm" style={{ color: "#0F5B3A" }}>
          Add New Notice
        </div>
        <div>
          <Label htmlFor="notice-title" className="text-xs">
            Title
          </Label>
          <Input
            id="notice-title"
            data-ocid="admin.notices.title.input"
            value={form.title}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, title: e.target.value }))
            }
            placeholder="Notice title"
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="notice-body" className="text-xs">
            Body
          </Label>
          <Textarea
            id="notice-body"
            data-ocid="admin.notices.body.textarea"
            value={form.body}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, body: e.target.value }))
            }
            placeholder="Notice content..."
            className="mt-1"
            rows={3}
          />
        </div>
        <Button
          data-ocid="admin.notices.add_button"
          type="submit"
          disabled={addMutation.isPending}
          style={{ background: "#0F5B3A", color: "white" }}
        >
          {addMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Adding...
            </>
          ) : (
            <>
              <Plus size={16} className="mr-1" /> Add Notice
            </>
          )}
        </Button>
      </form>

      {/* Notices List */}
      {isLoading ? (
        <div
          className="flex justify-center py-4"
          data-ocid="admin.notices.loading_state"
        >
          <Loader2 size={24} className="animate-spin" color="#0F5B3A" />
        </div>
      ) : !notices || notices.length === 0 ? (
        <div
          className="text-center py-8 text-gray-400 text-sm"
          data-ocid="admin.notices.empty_state"
        >
          No notices yet.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {notices.map((notice, i) => (
            <div
              key={notice.id.toString()}
              data-ocid={`admin.notices.item.${i + 1}`}
              className="bg-white rounded-xl p-3 border border-gray-100"
            >
              {editId === notice.id ? (
                <div className="flex flex-col gap-2">
                  <Input
                    data-ocid="admin.notices.edit.title.input"
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                  />
                  <Textarea
                    data-ocid="admin.notices.edit.body.textarea"
                    value={editForm.body}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, body: e.target.value }))
                    }
                    rows={3}
                  />
                  <div className="flex gap-2">
                    <Button
                      data-ocid={`admin.notices.save_button.${i + 1}`}
                      size="sm"
                      onClick={() => handleUpdate(notice.id)}
                      disabled={updateMutation.isPending}
                      style={{ background: "#0F5B3A", color: "white" }}
                    >
                      Save
                    </Button>
                    <Button
                      data-ocid={`admin.notices.cancel_button.${i + 1}`}
                      size="sm"
                      variant="outline"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-gray-800">
                      {notice.title}
                    </div>
                    <div className="text-xs text-gray-400">{notice.date}</div>
                    <div className="text-xs text-gray-600 mt-1 line-clamp-2">
                      {notice.body}
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button
                      type="button"
                      data-ocid={`admin.notices.edit_button.${i + 1}`}
                      onClick={() => startEdit(notice)}
                      className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Edit size={14} color="#0F5B3A" />
                    </button>
                    <button
                      type="button"
                      data-ocid={`admin.notices.delete_button.${i + 1}`}
                      onClick={() => handleDelete(notice.id)}
                      disabled={deleteMutation.isPending}
                      className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={14} color="#C0392B" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EventsAdmin() {
  const { data: events, isLoading } = useGetAllEvents();
  const addMutation = useAddEvent();
  const updateMutation = useUpdateEvent();
  const deleteMutation = useDeleteEvent();

  const [form, setForm] = useState({ title: "", description: "", date: "" });
  const [editId, setEditId] = useState<bigint | null>(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    date: "",
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date.trim()) return;
    try {
      await addMutation.mutateAsync(form);
      setForm({ title: "", description: "", date: "" });
      toast.success("Event added!");
    } catch {
      toast.error("Failed to add event.");
    }
  };

  const startEdit = (event: Event) => {
    setEditId(event.id);
    setEditForm({
      title: event.title,
      description: event.description,
      date: event.date,
    });
  };

  const handleUpdate = async (id: bigint) => {
    try {
      await updateMutation.mutateAsync({ id, ...editForm });
      setEditId(null);
      toast.success("Event updated!");
    } catch {
      toast.error("Failed to update event.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Event deleted.");
    } catch {
      toast.error("Failed to delete event.");
    }
  };

  return (
    <div className="flex flex-col gap-4" data-ocid="admin.events.section">
      {/* Add Form */}
      <form
        onSubmit={handleAdd}
        className="bg-gray-50 rounded-xl p-4 flex flex-col gap-3"
      >
        <div className="font-bold text-sm" style={{ color: "#0F5B3A" }}>
          Add New Event
        </div>
        <div>
          <Label htmlFor="event-title" className="text-xs">
            Title
          </Label>
          <Input
            id="event-title"
            data-ocid="admin.events.title.input"
            value={form.title}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, title: e.target.value }))
            }
            placeholder="Event title"
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="event-desc" className="text-xs">
            Description
          </Label>
          <Textarea
            id="event-desc"
            data-ocid="admin.events.description.textarea"
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            placeholder="Event description..."
            className="mt-1"
            rows={2}
          />
        </div>
        <div>
          <Label htmlFor="event-date" className="text-xs">
            Date
          </Label>
          <Input
            id="event-date"
            data-ocid="admin.events.date.input"
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, date: e.target.value }))
            }
            className="mt-1"
          />
        </div>
        <Button
          data-ocid="admin.events.add_button"
          type="submit"
          disabled={addMutation.isPending}
          style={{ background: "#0F5B3A", color: "white" }}
        >
          {addMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Adding...
            </>
          ) : (
            <>
              <Plus size={16} className="mr-1" /> Add Event
            </>
          )}
        </Button>
      </form>

      {/* Events List */}
      {isLoading ? (
        <div
          className="flex justify-center py-4"
          data-ocid="admin.events.loading_state"
        >
          <Loader2 size={24} className="animate-spin" color="#0F5B3A" />
        </div>
      ) : !events || events.length === 0 ? (
        <div
          className="text-center py-8 text-gray-400 text-sm"
          data-ocid="admin.events.empty_state"
        >
          No events yet.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {events.map((event, i) => (
            <div
              key={event.id.toString()}
              data-ocid={`admin.events.item.${i + 1}`}
              className="bg-white rounded-xl p-3 border border-gray-100"
            >
              {editId === event.id ? (
                <div className="flex flex-col gap-2">
                  <Input
                    data-ocid="admin.events.edit.title.input"
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                  />
                  <Textarea
                    data-ocid="admin.events.edit.description.textarea"
                    value={editForm.description}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    rows={2}
                  />
                  <Input
                    data-ocid="admin.events.edit.date.input"
                    type="date"
                    value={editForm.date}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                  />
                  <div className="flex gap-2">
                    <Button
                      data-ocid={`admin.events.save_button.${i + 1}`}
                      size="sm"
                      onClick={() => handleUpdate(event.id)}
                      disabled={updateMutation.isPending}
                      style={{ background: "#0F5B3A", color: "white" }}
                    >
                      Save
                    </Button>
                    <Button
                      data-ocid={`admin.events.cancel_button.${i + 1}`}
                      size="sm"
                      variant="outline"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-gray-800">
                      {event.title}
                    </div>
                    <div className="text-xs text-gray-400">{event.date}</div>
                    <div className="text-xs text-gray-600 mt-1 line-clamp-2">
                      {event.description}
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button
                      type="button"
                      data-ocid={`admin.events.edit_button.${i + 1}`}
                      onClick={() => startEdit(event)}
                      className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Edit size={14} color="#0F5B3A" />
                    </button>
                    <button
                      type="button"
                      data-ocid={`admin.events.delete_button.${i + 1}`}
                      onClick={() => handleDelete(event.id)}
                      disabled={deleteMutation.isPending}
                      className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={14} color="#C0392B" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
