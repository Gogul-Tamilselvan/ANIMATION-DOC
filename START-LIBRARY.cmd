@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to open the local library.
  pause
  exit /b 1
)
node -e "fetch('http://127.0.0.1:4173/catalog.json').then(async r=>process.exit((await r.json()).summary?.projects?0:1)).catch(()=>process.exit(1))" >nul 2>nul
if not errorlevel 1 (
  start "" "http://127.0.0.1:4173"
  exit /b 0
)
echo Motion Atlas opens at http://127.0.0.1:4173
echo Keep this window open while using the library.
start "" "http://127.0.0.1:4173"
node scripts/server.mjs
pause
