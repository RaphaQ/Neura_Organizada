@echo off
echo ========================================
echo  ORGANIZADOR DE TAREFAS - DEPLOY
echo ========================================
echo.

echo [1/5] Verificando Git...
git --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Git nao encontrado!
    echo Instale Git de https://git-scm.com
    pause
    exit /b 1
)
echo Git encontrado!

echo.
echo [2/5] Inicializando repositorio Git...
if not exist .git (
    git init
    echo Repositorio Git inicializado!
) else (
    echo Repositorio Git ja existe.
)

echo.
echo [3/5] Adicionando arquivos...
git add .
git status

echo.
echo [4/5] Fazendo commit...
set /p commit_msg="Digite a mensagem do commit (ou pressione Enter para usar padrao): "
if "%commit_msg%"=="" set commit_msg=Deploy do Organizador de Tarefas

git commit -m "%commit_msg%"

echo.
echo [5/5] Preparando para push...
echo.
echo ========================================
echo  PROXIMOS PASSOS MANUAIS:
echo ========================================
echo 1. Crie um repositorio no GitHub:
echo    - Acesse https://github.com
echo    - Clique em "New repository"
echo    - Nome: organizador-tarefas
echo    - Publico
echo    - Nao inicialize com README
echo.
echo 2. Execute os comandos que o GitHub mostrar:
echo    git remote add origin https://github.com/SEU_USUARIO/organizador-tarefas.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 3. Deploy no Render:
echo    - Acesse https://render.com
echo    - New Web Service
echo    - Conecte seu repositorio GitHub
echo    - Configure as variaveis de ambiente
echo.
echo 4. Sua aplicacao estara online em:
echo    https://organizador-tarefas-abc123.onrender.com
echo.
echo ========================================
echo Consulte DEPLOY_GUIA.md para detalhes!
echo ========================================
pause