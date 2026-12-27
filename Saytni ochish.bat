@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js topilmadi. https://nodejs.org saytidan ornating. & pause & exit /b)
node server.mjs
if errorlevel 1 pause
