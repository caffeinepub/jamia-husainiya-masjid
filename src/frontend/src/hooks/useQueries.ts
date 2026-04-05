import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Event, Notice, PrayerTimes } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllPrayerTimes() {
  const { actor, isFetching } = useActor();
  return useQuery<PrayerTimes[]>({
    queryKey: ["prayerTimes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPrayerTimes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPrayerTimesForDate(date: string) {
  const { actor, isFetching } = useActor();
  return useQuery<PrayerTimes | null>({
    queryKey: ["prayerTimes", date],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPrayerTimes(date);
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

export function useGetAllNotices() {
  const { actor, isFetching } = useActor();
  return useQuery<Notice[]>({
    queryKey: ["notices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllNotices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllEvents() {
  const { actor, isFetching } = useActor();
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEvents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdatePrayerTimes() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      date,
      times,
    }: { date: string; times: PrayerTimes }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updatePrayerTimes(date, times);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["prayerTimes"] });
    },
  });
}

export function useAddNotice() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ title, body }: { title: string; body: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addNotice(title, body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notices"] });
    },
  });
}

export function useUpdateNotice() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      title,
      body,
    }: { id: bigint; title: string; body: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateNotice(id, title, body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notices"] });
    },
  });
}

export function useDeleteNotice() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteNotice(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notices"] });
    },
  });
}

export function useAddEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      description,
      date,
    }: { title: string; description: string; date: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addEvent(title, description, date);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useUpdateEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      title,
      description,
      date,
    }: { id: bigint; title: string; description: string; date: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateEvent(id, title, description, date);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useDeleteEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteEvent(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}
