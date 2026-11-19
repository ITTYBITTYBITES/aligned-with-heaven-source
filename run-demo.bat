@echo off
setlocal EnableExtensions
cd /d "%~dp0"

echo ==========================================
echo   Aligned With Heaven - Local Demo
echo ==========================================
echo.

REM ---------- 1) Check Node.js ----------
where node >nul 2>&1
if %errorlevel% neq 0 goto NODE_MISSING

REM ---------- 2) Check npm ----------
where npm >nul 2>&1
if %errorlevel% neq 0 goto NODE_MISSING

goto NODE_OK

:NODE_MISSING
echo Node.js is not installed (or not on your PATH).
echo.

where winget >nul 2>&1
if %errorlevel% neq 0 goto MANUAL_INSTALL

set /p CHOICE="Node.js is not installed. Would you like to automatically install Node.js LTS using winget? (Y/N) "
if /i "%CHOICE%"=="Y" goto DO_WINGET
goto MANUAL_INSTALL

:DO_WINGET
echo.
echo Installing Node.js LTS with winget...
winget install OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
if %errorlevel% neq 0 (
  echo.
  echo winget reported a problem. You can install Node.js LTS manually from https://nodejs.org/
  start "" "https://nodejs.org/"
  pause
  exit /b 1
)
echo.
echo Node.js was installed (if no errors were shown above).
echo Please CLOSE this window and double-click run-demo.bat again so the new Node.js is picked up.
pause
exit /b 0

:MANUAL_INSTALL
echo.
echo Node.js is required to run the demo.
echo A browser window will now open to https://nodejs.org/
echo Download and install the "LTS" version (the big green button), then
echo close this window and double-click run-demo.bat again.
start "" "https://nodejs.org/"
pause
exit /b 1

:NODE_OK
where node
where npm
echo.

REM ---------- 3) Install dependencies only if missing ----------
if not exist "node_modules\" (
  echo First-time setup: installing dependencies ^(this can take a minute^)...
  call npm install
  if %errorlevel% neq 0 (
    echo.
    echo ERROR: npm install failed. Scroll up for details.
    pause
    exit /b 1
  )
) else (
  echo Dependencies already installed - skipping npm install.
)

echo.
echo Starting the local site at http://localhost:4321
echo Leave this window open while you use the site.
echo Press Ctrl+C in this window to stop the server.
echo.

REM ---------- 4) Open the browser ~2 seconds after the server starts ----------
start "" /b cmd /c "ping -n 3 127.0.0.1 >nul 2>&1 && start "" "http://localhost:4321""

call npm run dev

echo.
echo The server has stopped.
pause
endlocal
