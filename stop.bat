@echo off
echo Stopping DBMS Project...
echo.

docker-compose down

if %errorlevel% equ 0 (
    echo.
    echo Services stopped successfully! ✓
    echo.
) else (
    echo.
    echo ERROR: Failed to stop services!
    echo Check the error messages above.
)

pause