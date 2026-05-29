@REM ----------------------------------------------------------------------------
@REM Maven Start Up Batch script
@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.
@echo off

set MAVEN_PROJECTBASEDIR=%~dp0

if not "%JAVA_HOME%"=="" goto OkJHome
for %%i in (java.exe) do set JAVA_EXE=%%~$PATH:i
goto checkJava

:OkJHome
set JAVA_EXE=%JAVA_HOME%\bin\java.exe

:checkJava
if exist "%JAVA_EXE%" goto init
echo Error: JAVA_HOME is not set and no 'java' command found in PATH.
exit /b 1

:init
set MAVEN_OPTS=%MAVEN_OPTS% -Xmx512m

set WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar
set WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain
set DOWNLOAD_URL=https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar

if exist "%WRAPPER_JAR%" goto execute
echo Downloading Maven wrapper...
powershell -Command "Invoke-WebRequest -Uri '%DOWNLOAD_URL%' -OutFile '%WRAPPER_JAR%'"
if errorlevel 1 (
    echo Failed to download Maven wrapper. Please install Maven manually.
    exit /b 1
)

:execute
"%JAVA_EXE%" -cp "%WRAPPER_JAR%" %WRAPPER_LAUNCHER% %*
