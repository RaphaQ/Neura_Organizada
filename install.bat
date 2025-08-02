@echo off
echo ========================================
echo  ORGANIZADOR DE TAREFAS - INSTALACAO
echo ========================================
echo.

echo [1/4] Verificando Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Python nao encontrado!
    echo Por favor, instale Python 3.8+ de https://python.org
    pause
    exit /b 1
)
echo Python encontrado!

echo.
echo [2/4] Instalando dependencias...
pip install -r requirements.txt
if errorlevel 1 (
    echo ERRO: Falha ao instalar dependencias!
    pause
    exit /b 1
)

echo.
echo [3/4] Configurando ambiente...
if not exist .env (
    copy .env.example .env
    echo Arquivo .env criado!
    echo.
    echo IMPORTANTE: Edite o arquivo .env com suas credenciais do Supabase!
    echo.
) else (
    echo Arquivo .env ja existe.
)

echo.
echo [4/4] Instalacao concluida!
echo.
echo ========================================
echo  PROXIMOS PASSOS:
echo ========================================
echo 1. Configure o Supabase:
echo    - Crie um projeto em https://supabase.com
echo    - Execute o script supabase_setup.sql
echo    - Edite o arquivo .env com suas credenciais
echo.
echo 2. Execute a aplicacao:
echo    python run.py
echo.
echo ========================================
pause