@echo off
setlocal

cd /d "%~dp0"

echo.
echo Starting Portfolio Website...
echo Project: %CD%
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or not available in PATH.
  echo Install Node.js first, then run this file again.
  pause
  exit /b 1
)

if not exist "node_modules\.bin\vite.CMD" (
  echo Dependencies are missing. Installing now...
  echo.

  call npm install

  if errorlevel 1 (
    echo.
    echo Dependency install failed. Please check the error above.
    pause
    exit /b 1
  )
)

echo.
echo Opening dev server. Keep this window open while using the site.
echo URL: http://localhost:3000
echo.

call npm run dev

if errorlevel 1 (
  echo.
  echo Server failed to start. Please check the error above.
  pause
  exit /b 1
)
