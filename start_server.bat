@echo off
echo ========================================
echo   Chatbot API Server - Vakjargon Coach
echo ========================================
echo.

REM Check of Python geinstalleerd is
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is niet geinstalleerd of niet in PATH
    echo Installeer Python van https://www.python.org/
    pause
    exit /b 1
)

REM Check of dependencies geinstalleerd zijn
echo Controleren van dependencies...
pip show Flask >nul 2>&1
if errorlevel 1 (
    echo Dependencies worden geinstalleerd...
    pip install -r requirements.txt
    if errorlevel 1 (
        echo ERROR: Kon dependencies niet installeren
        pause
        exit /b 1
    )
)

echo.
echo Server wordt gestart op http://localhost:5000
echo Druk op Ctrl+C om te stoppen
echo.

REM Start de server
python chatbot_server.py

pause


