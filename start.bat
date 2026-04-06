@echo off
REM One-double-click launcher (Windows): dev server + proxy, then open the UI.
REM Requires: npm install and a configured .env (see README).
cd /d "%~dp0"
if not exist "node_modules\" (
  echo Run npm install in this folder first, then try again.
  pause
  exit /b 1
)
start "Grammar Tool" cmd /k "npm run dev:all"
REM Give Vite a moment to listen before opening the browser.
timeout /t 4 /nobreak >nul
start "" "http://localhost:5173"
