@echo off
echo Starting College IT System...

start "Backend Server" cmd /k "cd backend && npm run dev"
start "Frontend Client" cmd /k "cd frontend && npm run dev"

echo Servers launched in separate windows.
