# College IT Infrastructure & Computer Management System

## Overview
A full-stack web application for managing computers and IT assets in a college. It supports role-based access for Dean, HODs, and System Admins.

## Tech Stack
- **Frontend**: React, Tailwind CSS, Lucide React, Recharts
- **Backend**: Node.js, Express, MySQL, JWT

## Prerequisites
- Node.js (v14+)
- MySQL Server

## Setup Instructions

### 1. Database Setup
1. Ensure MySQL is running.
2. Create a database named `college_it_system` (or update `.env` with your preferred name).
3. The backend is configured to use `root` user with `root` password. If your MySQL setup is different, update `backend/.env`.

### 2. Backend Setup
```bash
cd backend
npm install
# To seed the database with initial users and data (REQUIRES DB CONNECTION TO BE WORKING)
node seed.js
# Start the server
npm run dev
```

**Default Accounts (Created by seed.js):**
- **Admin**: `admin@college.edu` / `123456`
- **Dean**: `dean@college.edu` / `123456`
- **HOD CS**: `hod.cs@college.edu` / `123456`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Demo Mode (Frontend Only)
If you want to explore the UI without setting up the backend/database:
1. Start the frontend (`npm run dev`).
2. On the Login screen, click the **Dean**, **HOD**, or **Admin** demo buttons at the bottom.
3. This mode uses mock data and does not persist changes to a database.


## Features
- **Dean**: View analytics, approve/reject HOD requests.
- **HOD**: View department systems, raise requests (New System, Repair, etc.).
- **Admin**: Manage all systems, execute approved requests.

## Troubleshooting
- If you see "Access denied" errors in the backend terminal, please check the `backend/.env` file and verify your MySQL `DB_PASSWORD`.
