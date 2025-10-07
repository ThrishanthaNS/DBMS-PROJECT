@echo off
echo Starting DBMS Project...
echo.

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker is not running!
    echo Please start Docker Desktop and try again.
    pause
    exit /b 1
)

echo Docker is running ✓
echo.

echo Building and starting services...
docker-compose up -d --build

if %errorlevel% equ 0 (
    echo.
    echo ============================================
    echo   DBMS Project Started Successfully! 🚀
    echo ============================================
    echo.
    echo Access your application at:
    echo   Frontend:    http://localhost:3000
    echo   Backend API: http://localhost:5000
    echo   phpMyAdmin:  http://localhost:8080
    echo   MySQL:       localhost:3306
    echo.
    echo Database Credentials:
    echo   Database: dbms_app
    echo   Username: dbms_user
    echo   Password: dbms_password
    echo.
    echo Wait a few moments for all services to initialize...
    echo.
    pause
) else (
    echo.
    echo ERROR: Failed to start services!
    echo Check the error messages above.
    pause
)