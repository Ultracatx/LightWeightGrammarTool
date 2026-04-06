@echo off
cd /d "%~dp0"
start "Grammar Tool" cmd /k "npm run dev:all"
timeout /t 4 /nobreak >nul
start "" "http://localhost:5173"
