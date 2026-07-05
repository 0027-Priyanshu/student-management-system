# Student Management System

A full-stack Student Management System with JWT authentication, role-based
access (Admin / Student), student & course management, dashboard stats, and
search/filter/pagination.

## Project Structure

```
student-management-system/
├── backend/     # Express + TypeScript + MongoDB (Mongoose) API
└── frontend/    # React + TypeScript + Vite SPA
```

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend reads config from `backend/.env`:

```
PORT=8002
MONGO_URI=mongodb://localhost:27017/student007_db
JWT_SECRET=supersecret123
```

Make sure MongoDB is running locally (or update `MONGO_URI` to point at your
own instance, e.g. MongoDB Atlas). On first successful connection, the server
auto-seeds a default admin account if one doesn't already exist:

- **Email:** `admin@gmail.com`
- **Password:** `admin123`

The API will be available at `http://localhost:8002/api/v1`.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on Vite's dev server (default `http://localhost:5173`) and
talks to the backend at `http://localhost:8002/api/v1` (configured in
`frontend/src/services/api.ts`). Update that base URL if you run the backend
on a different port/host.

## Features

- **Auth:** Register / Login with JWT, role-based access (Admin, Student)
- **Students:** Add, edit, delete, view profile, search by name, filter by
  course, pagination
- **Courses:** Add, edit, delete, assign courses to students, view enrolled
  courses
- **Dashboard** (Admin only): total students, total courses, recent
  registrations
- Students can view the Students/Courses/Profile pages but only Admins can
  create/edit/delete records or view the Dashboard.

## Default Login

Use the seeded admin account above, or register a new account from the
`/register` page (choose the "Admin" or "Student" role at signup).
