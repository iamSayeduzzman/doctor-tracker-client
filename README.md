# CareGuideBD — Doctor Tracker Admin Portal

A full-stack healthcare analytics and doctor-patient management dashboard built with Next.js 16 (App Router), TypeScript, Tailwind CSS, and Recharts.

## Live Links
- **Live Application:** [https://doctor-tracker-client-inky.vercel.app](https://doctor-tracker-client-inky.vercel.app)
- **Backend API:** [https://doctor-tracker-server-1vvv.onrender.com/api](https://doctor-tracker-server-1vvv.onrender.com/api)
- **Backend Repository:** [https://github.com/iamSayeduzzman/doctor-tracker-server](https://github.com/iamSayeduzzman/doctor-tracker-server)

## Demo Login Credentials
- **Email:** `admin@careguidebd.com`
- **Password:** `password123`

## Features
- **Protected Admin Authentication:** JWT-based login with cookie persistence and Next.js proxy route protection.
- **Interactive Analytics Dashboard:** Real-time KPI summary cards and dynamic charts (Patients per Doctor, Date-wise Patient Visits, Medical Condition Distribution) filterable by doctor and date range.
- **Doctors Directory:** Searchable, filterable, and paginated physician cards with profile detail views and cascade deletion.
- **Patients Management:** Full CRUD workflow with debounced search, doctor/date filtering, and modal forms.

## Tech Stack
- **Framework:** Next.js 16 (App Router), React, TypeScript
- **Styling & Icons:** Tailwind CSS, Lucide React
- **Data Visualization:** Recharts
- **HTTP Client:** Axios with request/response interceptors

## Local Setup
1. Run `npm install`
2. Create `.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
3. Run `npm run dev`