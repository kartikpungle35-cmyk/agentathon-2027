@echo off
title AGENTATHON 2027 — MERN Server Launcher
cd /d "%~dp0"
echo Starting AGENTATHON MERN server on http://localhost:5000 ...
start "" cmd /c "timeout /t 2 >nul & start http://localhost:5000"
node server/index.js
pause
