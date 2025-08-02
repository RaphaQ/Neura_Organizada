# 🌐 Guia de Deploy - Colocar na Internet

Este guia mostra como colocar seu Organizador de Tarefas online para acessar de qualquer lugar.

## 🚀 Opção 1: Render (Recomendado - GRATUITO)

### Por que Render?
- ✅ **Gratuito** para projetos pequenos
- ✅ **Fácil de usar** - deploy automático
- ✅ **HTTPS** automático
- ✅ **Domínio gratuito** (.onrender.com)
- ✅ **Suporte Python/Flask** nativo

### Passo a Passo - Render

#### 1. Preparar o Projeto
Já está pronto! Os arquivos necessários foram criados:
- `render.yaml` - Configuração do Render
- `Procfile` - Comando de inicialização
- `requirements.txt` - Atualizado com gunicorn

#### 2. Criar Conta no GitHub
1. Acesse [github.com](https://github.com)
2. Crie uma conta gratuita
3. Crie um novo repositório público chamado `organizador-tarefas`

#### 3. Fazer Upload do Projeto
```bash
# No terminal, dentro da pasta do projeto:
git init
git add .
git commit -m "Primeiro commit - Organizador de Tarefas"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/organizador-tarefas.git
git push -u origin main
```

#### 4. Deploy no Render
1. Acesse [render.com](https://render.com)
2. Crie conta gratuita (pode usar GitHub)
3. Clique em "New +" → "Web Service"
4. Conecte seu repositório GitHub
5. Configure:
   - **Name**: `organizador-tarefas`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn --bind 0.0.0.0:$PORT app:app`
6. Clique em "Create Web Service"

#### 5. Configurar Variáveis de Ambiente
No painel do Render, vá em "Environment":
```
SECRET_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hcG1qYW1temljdXlkZWJrbGd2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MTkwMjE2OCwiZXhwIjoyMDY3NDc4MTY4fQ.BuJgab5OXgQOm1cGZ-k2-xr2eB4CKKr354wUpWB8CK8

SUPABASE_URL = https://mapmjammzicuydebklgv.supabase.co

SUPABASE_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hcG1qYW1temljdXlkZWJrbGd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5MDIxNjgsImV4cCI6MjA2NzQ3ODE2OH0.GDSwSumdiGOOPf1n6QedZIyE3bz7kySPHBMuGBmkZus

FLASK_DEBUG = False
```

#### 6. Acessar Aplicação
Após o deploy (5-10 minutos), você receberá uma URL como:
`https://organizador-tarefas-abc123.onrender.com`

---

## 🔥 Opção 2: Heroku (Pago após 2022)

### Passo a Passo - Heroku

#### 1. Instalar Heroku CLI
- Baixe em [devcenter.heroku.com/articles/heroku-cli](https://devcenter.heroku.com/articles/heroku-cli)

#### 2. Deploy
```bash
# Login no Heroku
heroku login

# Criar app
heroku create organizador-tarefas-seu-nome

# Configurar variáveis
heroku config:set SECRET_KEY="sua_secret_key"
heroku config:set SUPABASE_URL="https://mapmjammzicuydebklgv.supabase.co"
heroku config:set SUPABASE_KEY="sua_supabase_key"
heroku config:set FLASK_DEBUG="False"

# Deploy
git push heroku main
```

---

## ⚡ Opção 3: Railway (Gratuito com Limites)

### Passo a Passo - Railway

1. Acesse [railway.app](https://railway.app)
2. Conecte com GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Selecione seu repositório
5. Configure variáveis de ambiente
6. Deploy automático!

---

## 🐳 Opção 4: DigitalOcean App Platform

### Passo a Passo - DigitalOcean

1. Acesse [cloud.digitalocean.com](https://cloud.digitalocean.com)
2. "Create" → "Apps"
3. Conecte GitHub
4. Configure:
   - **Source**: Seu repositório
   - **Type**: Web Service
   - **Run Command**: `gunicorn --bind 0.0.0.0:$PORT app:app`
5. Adicione variáveis de ambiente
6. Deploy!

---

## 🔧 Configurações Adicionais

### Para Produção - Atualize config.py
```python
class Config:
    # Usar variáveis de ambiente em produção
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'fallback-key'
    SUPABASE_URL = os.environ.get('SUPABASE_URL')
    SUPABASE_KEY = os.environ.get('SUPABASE_KEY')
    DEBUG = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    
    # Configurações de produção
    HOST = '0.0.0.0'
    PORT = int(os.environ.get('PORT', 5000))
```

### Domínio Personalizado (Opcional)
Após deploy, você pode:
1. Comprar domínio (ex: GoDaddy, Namecheap)
2. Configurar DNS para apontar para sua aplicação
3. Configurar HTTPS (automático na maioria das plataformas)

---

## 📱 Testando a Aplicação Online

### Checklist Pós-Deploy
- [ ] Aplicação carrega sem erros
- [ ] Registro de usuário funciona
- [ ] Login funciona
- [ ] Criar tarefas funciona
- [ ] Alarmes funcionam (pode ter limitações no mobile)
- [ ] Interface responsiva funciona
- [ ] HTTPS está ativo

### URLs de Teste
Após deploy, teste estas rotas:
- `/` - Dashboard (deve redirecionar para login)
- `/login` - Página de login
- `/register` - Página de registro

---

## 🛡️ Segurança em Produção

### Configurações Importantes
1. **DEBUG = False** em produção
2. **SECRET_KEY** única e segura
3. **HTTPS** sempre ativo
4. **Variáveis de ambiente** para credenciais
5. **Supabase RLS** ativo (já configurado)

### Monitoramento
- Verifique logs regularmente
- Configure alertas de erro
- Monitore uso de recursos

---

## 💰 Custos Estimados

### Gratuito
- **Render**: 750 horas/mês grátis
- **Railway**: $5 crédito inicial
- **Heroku**: Não mais gratuito

### Pago (se necessário)
- **Render Pro**: $7/mês
- **Railway**: $5-20/mês
- **DigitalOcean**: $5-12/mês
- **Heroku**: $7/mês

---

## 🚀 Recomendação Final

**Para começar: Use o Render (gratuito)**

1. É gratuito e confiável
2. Deploy automático via GitHub
3. HTTPS incluído
4. Fácil de configurar
5. Boa performance

**Passos resumidos:**
1. Criar conta GitHub
2. Fazer upload do projeto
3. Criar conta Render
4. Conectar repositório
5. Configurar variáveis
6. Deploy automático!

Em 30 minutos você terá sua aplicação online e acessível de qualquer lugar do mundo! 🌍

---

## 📞 Suporte

Se tiver problemas:
1. Verifique logs da plataforma
2. Confirme variáveis de ambiente
3. Teste localmente primeiro
4. Consulte documentação da plataforma

**Sua aplicação estará online em:** `https://seu-app.onrender.com` 🎉