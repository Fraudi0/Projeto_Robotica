@echo off
setlocal

cd /d "%~dp0\frontend" || (
  echo [ERRO] Pasta frontend nao encontrada.
  exit /b 1
)

if not exist node_modules (
  echo [INFO] Instalando dependencias do frontend...
  call npm.cmd install || exit /b 1
)

echo [INFO] Iniciando frontend local em http://localhost:5173
call npm.cmd run local
