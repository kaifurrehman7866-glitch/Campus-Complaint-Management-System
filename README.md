# Campus Complaint and Maintenance Management System

A local three-module campus complaint management web application for students and administrators.

## Features
- Student registration, login, logout, and account profile
- Student complaint submission, personal complaint list, search, details, and status tracking
- Administrator dashboard, complaint search and filters, status updates, remarks, history, and statistics
- JWT HTTP-only cookie authentication, bcrypt password hashing, role authorization, Helmet, CORS, rate limiting, and parameterized SQLite queries

## Technology
- React 18, Vite 6, JavaScript, Lucide React
- Node.js 24 LTS-compatible, Express 4
- SQLite using built-in `node:sqlite`
- Node.js built-in test runner

## Prerequisites
- Node.js 22.5 or newer (Node.js 24 is recommended)
- npm

Verify `node:sqlite`:
```powershell
node --version
npm --version
node -e "const { DatabaseSync } = require('node:sqlite'); console.log(typeof DatabaseSync)"
```

## Installation
```powershell
npm install
npm run install:all
```

## Environment Configuration
Copy `.env.example` to `.env` and configure it.
```powershell
Copy-Item .env.example .env
```
Set a unique `JWT_SECRET` and the initial administrator credentials. Do not commit `.env`.

## Database and First Administrator
The server creates `campus_complaint.sqlite` and runs `database/schema.sql` automatically. The first administrator is seeded only when `ADMIN_EMAIL` and `ADMIN_PASSWORD` are configured and no matching administrator exists.

Example:
```text
ADMIN_FULL_NAME=Campus Administrator
ADMIN_EMAIL=admin@campus.local
ADMIN_PASSWORD=ChangeThisBeforeFirstRun!42
```
Use a strong password and change it after initial setup in a real deployment.

## Run
```powershell
npm run dev
```
- Frontend: http://127.0.0.1:5173
- Backend: http://127.0.0.1:5000

For the backend only:
```powershell
npm start
```

## Tests
```powershell
npm test
```

## Build
```powershell
npm run build
```
The production client bundle is written to `client/dist`.

## Project Structure
- `client/` - React frontend
- `server/` - Express REST API
- `database/schema.sql` - SQLite schema
- `documentation/` - project management and design documents
- `tests/` - automated Node.js tests

## Troubleshooting
- If port 5000 or 5173 is occupied, stop the existing process or change `PORT`/Vite configuration.
- If `node:sqlite` is unavailable, upgrade Node.js to 22.5 or newer.
- If login state is not retained, confirm the frontend and backend origins match the configured local CORS URL.
- Delete the local SQLite file only to reset all local data; the schema and configured administrator will be recreated on next startup.
