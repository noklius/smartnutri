@echo off
echo Создание структуры проекта SmartNutri...

:: Создаем папки
mkdir client\public
mkdir client\src
mkdir client\src\components
mkdir client\src\pages
mkdir client\src\utils
mkdir client\src\styles

mkdir server\src
mkdir server\src\controllers
mkdir server\src\models
mkdir server\src\routes
mkdir server\src\middleware

mkdir docs
mkdir scripts

echo Структура создана!

:: Создаем основные файлы
echo # SmartNutri > README.md
echo node_modules/ > .gitignore
echo .env >> .gitignore

echo.
echo Проект готов! Установите зависимости:
echo 1. cd /d D:\smartnutri-project
echo 2. npm init -y
echo 3. Установите зависимости из package.json
pause