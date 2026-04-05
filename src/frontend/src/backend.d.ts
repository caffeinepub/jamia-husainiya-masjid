import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Notice {
    id: bigint;
    title: string;
    body: string;
    date: string;
}
export interface Event {
    id: bigint;
    title: string;
    date: string;
    description: string;
}
export interface UserProfile {
    name: string;
}
export interface PrayerTimes {
    asr: string;
    jumuah: string;
    maghrib: string;
    date: string;
    fajr: string;
    isha: string;
    dhuhr: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addEvent(title: string, description: string, date: string): Promise<bigint>;
    addNotice(title: string, body: string): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteEvent(id: bigint): Promise<void>;
    deleteNotice(id: bigint): Promise<void>;
    getAllEvents(): Promise<Array<Event>>;
    getAllNotices(): Promise<Array<Notice>>;
    getAllPrayerTimes(): Promise<Array<PrayerTimes>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getEvent(id: bigint): Promise<Event | null>;
    getNotice(id: bigint): Promise<Notice | null>;
    getPrayerTimes(date: string): Promise<PrayerTimes | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateEvent(id: bigint, title: string, description: string, date: string): Promise<void>;
    updateNotice(id: bigint, title: string, body: string): Promise<void>;
    updatePrayerTimes(date: string, times: PrayerTimes): Promise<void>;
}
