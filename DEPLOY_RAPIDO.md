# 🚀 Deploy Rápido - 10 Minutos Online!

## ⚡ Método Mais Rápido: Render

### 1️⃣ Preparar GitHub (2 minutos)
```bash
# Execute o script automático
deploy.bat

# OU manualmente:
git init
git add .
git commit -m "Deploy Organizador de Tarefas"
```

### 2️⃣ Criar Repositório GitHub (2 minutos)
1. Acesse [github.com](https://github.com)
2. Clique "New repository"
3. Nome: `organizador-tarefas`
4. Público ✅
5. Create repository

### 3️⃣ Fazer Upload (1 minuto)
```bash
# Copie os comandos que o GitHub mostrar:
git remote add origin https://github.com/SEU_USUARIO/organizador-tarefas.git
git branch -M main
git push -u origin main
```

### 4️⃣ Deploy no Render (3 minutos)
1. Acesse [render.com](https://render.com)
2. "Sign up" com GitHub
3. "New +" → "Web Service"
4. Conecte seu repositório `organizador-tarefas`
5. Configure:
   - **Name**: `organizador-tarefas`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn --bind 0.0.0.0:$PORT app:app`

### 5️⃣ Configurar Variáveis (2 minutos)
Na seção "Environment Variables", adicione:

```
SECRET_KEY
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hcG1qYW1temljdXlkZWJrbGd2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MTkwMjE2OCwiZXhwIjoyMDY3NDc4MTY4fQ.BuJgab5OXgQOm1cGZ-k2-xr2eB4CKKr354wUpWB8CK8

SUPABASE_URL
https://mapmjammzicuydebklgv.supabase.co

SUPABASE_KEY
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hcG1qYW1temljdXlkZWJrbGd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5MDIxNjgsImV4cCI6MjA2NzQ3ODE2OH0.GDSwSumdiGOOPf1n6QedZIyE3bz7kySPHBMuGBmkZus

FLASK_DEBUG
False
```

### 6️⃣ Deploy! ✨
Clique "Create Web Service" e aguarde 5-10 minutos.

## 🎉 Resultado

Sua aplicação estará online em:
`https://organizador-tarefas-abc123.onrender.com`

## 📱 Teste Imediato

1. Acesse a URL fornecida
2. Crie uma conta
3. Adicione uma tarefa
4. Teste os alarmes
5. Compartilhe com amigos!

## 🔄 Atualizações Futuras

Para atualizar a aplicação:
```bash
git add .
git commit -m "Nova atualização"
git push
```

O Render fará deploy automático! 🚀

---

**Total: ~10 minutos e sua aplicação está ONLINE! 🌍**