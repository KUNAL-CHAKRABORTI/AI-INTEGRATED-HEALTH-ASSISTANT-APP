@echo off
if not exist "tools\ngrok.exe" (
    echo Ngrok not found. Download from https://ngrok.com/download
    echo Extract ngrok.exe to ./tools/ folder.
    echo Then run this script again.
    pause
    exit /b 1
)
tools\ngrok.exe http 3000
pause

