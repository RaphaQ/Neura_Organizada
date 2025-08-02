# 🗄️ Configuração do Supabase

Este guia irá te ajudar a configurar o banco de dados Supabase para o Organizador de Tarefas.

## 📋 Pré-requisitos

- Conta no [Supabase](https://supabase.com) (gratuita)
- Email válido para verificação

## 🚀 Passo a Passo

### 1. Criar Conta no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Clique em "Start your project"
3. Faça login com GitHub, Google ou crie uma conta com email
4. Confirme seu email se necessário

### 2. Criar Novo Projeto

1. No dashboard, clique em "New Project"
2. Escolha uma organização (ou crie uma nova)
3. Preencha os dados do projeto:
   - **Name**: `organizador-tarefas` (ou nome de sua escolha)
   - **Database Password**: Crie uma senha forte e **anote-a**
   - **Region**: Escolha a região mais próxima (ex: South America)
4. Clique em "Create new project"
5. Aguarde alguns minutos para o projeto ser criado

### 3. Obter Credenciais do Projeto

1. No dashboard do seu projeto, vá para **Settings** (⚙️) no menu lateral
2. Clique em **API**
3. Você verá duas informações importantes:
   - **Project URL**: `https://seu-projeto-id.supabase.co`
   - **anon public key**: Uma chave longa começando com `eyJ...`
4. **Copie essas informações** - você precisará delas

### 4. Configurar o Banco de Dados

1. No menu lateral, clique em **SQL Editor**
2. Clique em "New query"
3. Copie todo o conteúdo do arquivo `supabase_setup.sql` deste projeto
4. Cole no editor SQL
5. Clique em "Run" para executar o script
6. Você deve ver a mensagem "Success. No rows returned"

### 5. Configurar Variáveis de Ambiente

1. Abra o arquivo `.env` na raiz do projeto
2. Substitua os valores pelas suas credenciais:

```env
# Configurações do Flask
SECRET_KEY=sua_chave_secreta_muito_segura_aqui
FLASK_DEBUG=True
FLASK_HOST=0.0.0.0
FLASK_PORT=5000

# Configurações do Supabase
SUPABASE_URL=https://seu-projeto-id.supabase.co
SUPABASE_KEY=sua_chave_publica_aqui
```

**Exemplo real:**
```env
SUPABASE_URL=https://abcdefghijklmnop.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY5...
```

### 6. Verificar Configuração

1. Salve o arquivo `.env`
2. Execute o comando: `python run.py`
3. Se tudo estiver correto, você verá:
   ```
   ✅ Conectado ao Supabase com sucesso!
   🌐 Servidor: http://0.0.0.0:5000
   ```

## 🔍 Verificando as Tabelas

Para verificar se as tabelas foram criadas corretamente:

1. No Supabase, vá para **Table Editor**
2. Você deve ver duas tabelas:
   - `usuarios` - Para armazenar dados dos usuários
   - `tarefas` - Para armazenar as tarefas

### Estrutura da Tabela `usuarios`
- `id` (int8) - Chave primária
- `nome` (varchar) - Nome do usuário
- `email` (varchar) - Email único
- `senha` (varchar) - Hash da senha
- `created_at` (timestamptz) - Data de criação
- `updated_at` (timestamptz) - Data de atualização

### Estrutura da Tabela `tarefas`
- `id` (int8) - Chave primária
- `user_id` (int8) - ID do usuário (chave estrangeira)
- `titulo` (varchar) - Título da tarefa
- `descricao` (text) - Descrição da tarefa
- `data_inicio` (timestamptz) - Data/hora de início
- `data_fim` (timestamptz) - Data/hora de fim
- `tipo` (varchar) - Tipo: diaria, semanal, mensal
- `status` (varchar) - Status: pendente, em_andamento, concluida
- `created_at` (timestamptz) - Data de criação
- `updated_at` (timestamptz) - Data de atualização

## 🛡️ Segurança

O projeto já está configurado com:
- **Row Level Security (RLS)**: Cada usuário só vê suas próprias tarefas
- **Hash de senhas**: Senhas são criptografadas com SHA-256
- **Validação de dados**: Tanto no frontend quanto no backend

## ❌ Problemas Comuns

### Erro: "Invalid API key"
- Verifique se copiou a chave correta (anon public key)
- Certifique-se de que não há espaços extras na chave

### Erro: "Project not found"
- Verifique se a URL está correta
- Certifique-se de que o projeto está ativo no Supabase

### Erro: "relation does not exist"
- Execute novamente o script `supabase_setup.sql`
- Verifique se não houve erros na execução

### Tabelas não aparecem
- Aguarde alguns minutos após executar o script
- Atualize a página do Supabase
- Verifique se executou o script completo

## 📞 Suporte

Se você encontrar problemas:

1. Verifique se seguiu todos os passos
2. Consulte a [documentação do Supabase](https://supabase.com/docs)
3. Verifique os logs no terminal ao executar `python run.py`

## 🎉 Próximos Passos

Após configurar o Supabase:

1. Execute `python run.py`
2. Acesse `http://localhost:5000`
3. Crie sua primeira conta
4. Comece a organizar suas tarefas!

---

**Dica**: Mantenha suas credenciais do Supabase seguras e nunca as compartilhe publicamente!