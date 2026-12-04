@echo off
title Biblia em 1 Ano - Emulador Android

echo ===================================================
echo   INICIANDO BIBLIA EM 1 ANO NO EMULADOR ANDROID
echo ===================================================
echo.

cd /d "%~dp0"

set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
set "PATH=%JAVA_HOME%\bin;%PATH%"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "PATH=%ANDROID_HOME%\platform-tools;%PATH%"

echo [1/4] Sincronizando arquivos web...
call npx cap sync android
if %errorlevel% neq 0 (
    echo [ERRO] Falha ao sincronizar arquivos do Capacitor.
    goto :erro
)

echo.
echo [2/4] Verificando emulador Android...
adb wait-for-device
if %errorlevel% neq 0 (
    echo [ERRO] Nenhum emulador ou dispositivo conectado foi encontrado.
    goto :erro
)

echo.
echo [3/4] Compilando APK Android...
cd android
call gradlew.bat assembleDebug
if %errorlevel% neq 0 (
    echo [ERRO] Falha na compilacao do Gradle.
    cd ..
    goto :erro
)
cd ..

echo.
echo [4/4] Instalando e iniciando app no emulador...
adb install -r "android\app\build\outputs\apk\debug\app-debug.apk"
if %errorlevel% neq 0 (
    echo [ERRO] Falha ao instalar o APK no emulador.
    goto :erro
)

adb shell am start -n br.org.afesantos.bibliaem1ano/.MainActivity
if %errorlevel% neq 0 (
    echo [ERRO] Falha ao iniciar a tela principal.
    goto :erro
)

echo.
echo ===================================================
echo   APLICATIVO INICIADO COM SUCESSO NO EMULADOR!
echo ===================================================
ping 127.0.0.1 -n 4 > nul
exit /b 0

:erro
echo.
echo ===================================================
echo   OCORREU UM ERRO DURANTE A EXECUCAO
echo ===================================================
pause
exit /b 1
