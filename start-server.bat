@echo off
echo Starting server...
:start
node server.js
echo Server stopped. Restarting in 2 seconds...
timeout /t 2 >nul
goto start
