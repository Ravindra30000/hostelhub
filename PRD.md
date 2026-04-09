# 🚀 PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Product Name:** HostelHub
**Version:** MVP v1
**Platform:** Web App (Next.js)

## 1. 🎯 Product Overview

### Problem
- Students struggle to find reliable hostels & mess services.
- No transparency: rooms, pricing, conditions.
- Mess owners face food wastage due to poor tracking.
- Hostel owners lack digital management tools.

### Solution
A two-sided platform:
- **Students** → Discover & book hostels + mess
- **Owners** → Manage rooms, meals, and operations

## 2. 👥 User Personas

1. **Student (End User)**
   - Searches hostel/mess
   - Views rooms, menus, pricing
   - Books or contacts owner
2. **Hostel Owner**
   - Lists hostel
   - Updates room availability
   - Manages bookings
3. **Mess Owner**
   - Uploads daily menu
   - Tracks attendance (present/absent)
   - Reduces food wastage

## 3. 🧩 Core MVP Features

### 🧑‍🎓 Student Side
- Search hostels by location
- View hostel details (Photos, Pricing, Facilities, Room availability)
- View mess details (Weekly menu, Pricing)
- Contact / request booking

### 🏢 Owner Side (Hostel + Mess Dashboard)
- Create profile
- Add property/mess
- Upload Images, Menu, Rules
- Manage Room availability (occupied / vacant) & Student requests

### 🍽️ Mess Management System
- Mark students (Present/Absent)
- Show daily count
- Estimate food requirement

## 4. 🖥️ Screens & UI Flow

### 🌐 Public Screens
1. **Landing Page** (Hero section, Search bar, Featured hostels)
2. **Search Results Page** (List of hostels, Filters)
3. **Hostel Detail Page** (Images carousel, Room details, Availability, Mess info, Contact button)

### 🔐 Auth Screens
- Login / Signup
- Role selection: Student, Owner

### 📊 Owner Dashboard
1. **Dashboard Home** (Total rooms, Occupied vs vacant, Today's mess count)
2. **Hostel Management** (Add/Edit hostel, Upload photos, Update room status)
3. **Mess Management** (Add menu, Mark attendance, View daily summary)
4. **Requests / Leads** (Student inquiries, Accept / Reject)

## 5. 🧭 Navigation Structure

**Public**
 ├── Home
 ├── Search
 ├── Hostel Details
 ├── Login/Signup

**Authenticated**
 ├── Dashboard
 │    ├── Hostel Management
 │    ├── Mess Management
 │    ├── Requests
 │    └── Profile

## 6. ⚙️ Tech Stack (Recommended)
- **Frontend:** Next.js (App Router), Tailwind CSS, ShadCN UI
- **Backend / Database / Auth:** Supabase (PostgreSQL, GoTrue Auth)
- **Storage:** Supabase Storage

## 7. 🧱 Database Schema (Basic)

**Users, Hostels, Mess, Attendance, Requests**

## 8. 🔌 API Routes Design
- Auth (via Supabase Auth API)
- Hostels (`GET`, `POST`, `PUT`, `DELETE`)
- Mess (`GET`, `POST`, `PUT`)
- Attendance (`GET`, `POST`)
- Requests (`GET`, `POST`, `PUT`)

## 9. 🔄 Core User Flows
- **Student Flow:** Open site -> Search hostel -> View details -> Send request
- **Owner Flow:** Signup -> Create hostel -> Upload details -> Manage rooms -> Track mess

## 10. 🚀 MVP Scope (Strict)
**Include ONLY:** Hostel listing, Mess menu, Attendance tracking, Owner dashboard, Basic booking request.
