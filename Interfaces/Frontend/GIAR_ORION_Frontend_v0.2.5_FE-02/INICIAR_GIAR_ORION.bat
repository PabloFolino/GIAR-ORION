@echo off
setlocal
cd /d "%~dp0"
set PORT=8765
echo.
echo GIAR-ORION Frontend - servidor local
echo La configuracion avatar_config.json se leera desde el archivo JSON.
echo Para cerrar el servidor, presione Ctrl+C en esta ventana.
echo.
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:%PORT%/index.html"
py -m http.server %PORT% --bind 127.0.0.1
if errorlevel 1 (
    echo.
    echo No se pudo iniciar con el lanzador py. Intentando con python...
    python -m http.server %PORT% --bind 127.0.0.1
)
endlocal
