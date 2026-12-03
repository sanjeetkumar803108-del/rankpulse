@echo off
title RankPulse Preview Server (localhost:5175)
cd /d "%~dp0"
set TEMP=D:\temp
set TMP=D:\temp
echo Starting RankPulse Preview Server on http://localhost:5175 ...
call .\node_modules\.bin\vite.cmd --port 5175 --host
pause
