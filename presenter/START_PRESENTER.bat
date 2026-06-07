@echo off
title AuditForge Presenter
cd /d "%~dp0.."
echo.
echo   Starting the AuditForge presentation + presenter console...
echo   A browser tab will open with the CONTROL PANEL.
echo   Keep THIS window open during the talk. Close it to stop.
echo.
call npm run dev -- --open /presenter.html
pause
