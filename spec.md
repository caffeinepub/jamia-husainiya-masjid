# Jamia Husainiya Masjid Margoobpur App

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Welcome screen with Bismillah (Arabic), Assalamu Alaikum (bilingual), and welcome message
- Next Prayer card showing upcoming prayer name (English + Arabic) and time
- Bottom navigation bar with 5 tabs: Home, Namaz, Notice, Contact, Map
- **Home screen**: Welcome content + next prayer card
- **Namaz screen**: Full daily prayer times table (Fajr, Dhuhr, Asr, Maghrib, Isha, Jumu'ah)
- **Notice screen**: Mosque announcements list with title, date, and body
- **Contact screen**: Mosque name, address, phone, email
- **Map screen**: Embedded Google Maps iframe showing mosque location (Margoobpur)
- **Admin Panel**: Login-gated page for Imam/teachers to:
  - Update prayer times
  - Post/edit/delete notices
  - Post/edit/delete events
- Role-based authorization: admin role for imam/teachers, public read for all users

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend (Motoko):
   - Store prayer times (Fajr, Dhuhr, Asr, Maghrib, Isha, Jumu'ah) as updatable records
   - Store notices list (id, title, body, date)
   - Store events list (id, title, description, date)
   - getPrayerTimes, setPrayerTimes (admin only)
   - getNotices, addNotice, updateNotice, deleteNotice (admin only for write)
   - getEvents, addEvent, updateEvent, deleteEvent (admin only for write)
   - Authorization component for admin access control

2. Frontend:
   - Mobile-first layout (max-width ~430px, centered)
   - Mosque green (#0F5B3A) + gold (#C8A24A) color scheme
   - Arabic + English bilingual labels
   - Bottom nav tabs
   - Admin login via Internet Identity with role check
   - All 5 screens as tab panels
   - Admin panel accessible via settings/gear icon on Home
