@echo off
rem ── GHOST RIDER — one-click local server ──────────────────────────
rem Browsers block module scripts and video textures on file://,
rem so the site must run from a local server. Any static server works.
cd /d "%~dp0"
echo.
echo   GHOST RIDER — igniting at http://localhost:5173
echo   (close this window to stop the server)
echo.

where py >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:5173
  py -m http.server 5173
  goto :eof
)

where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:5173
  python -m http.server 5173
  goto :eof
)

where npx >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:5173
  npx --yes serve -l 5173 .
  goto :eof
)

echo   No Python or Node.js found.
echo   Install either one, or serve this folder with any static server.
pause
