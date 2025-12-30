@echo off
echo Cleaning Vite cache...
rmdir /s /q "frontend\node_modules\.vite" 2>nul
cd frontend
echo Starting Frontend...
npm run dev
pause
