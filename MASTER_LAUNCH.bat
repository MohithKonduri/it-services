@echo off
echo ==========================================
echo    COLLEGE IT SYSTEM - MASTER LAUNCHER
echo ==========================================
echo.
echo Cleaning up environment...
taskkill /f /im node.exe 2>nul
rmdir /s /q "frontend\node_modules\.vite" 2>nul

echo.
echo [1/2] Launching Backend Server (Terminal 1)
start "IT-BACKEND" cmd /k "cd backend && npm run dev"

echo.
echo [2/2] Launching Frontend Portal (Terminal 2)
start "IT-FRONTEND" cmd /k "cd frontend && npm run dev"

echo.
echo ==========================================
echo ALL SYSTEMS GO!
echo Portal will be available at http://localhost:3000
echo ==========================================
pause
