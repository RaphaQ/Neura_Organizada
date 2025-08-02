# 🚀 Início Rápido - Organizador de Tarefas

## ⚡ Instalação em 5 Minutos

### 1. Instalar Dependências
```bash
# Execute o instalador automático (Windows)
install.bat

# OU instale manualmente
pip install -r requirements.txt
```

### 2. Configurar Supabase
```bash
# 1. Crie uma conta em https://supabase.com
# 2. Crie um novo projeto
# 3. Execute o script SQL (supabase_setup.sql) no SQL Editor
# 4. Copie URL e chave do projeto
# 5. Edite o arquivo .env com suas credenciais
```

### 3. Executar Aplicação
```bash
python run.py
```

### 4. Acessar Sistema
- Abra: `http://localhost:5000`
- Crie sua conta
- Comece a organizar suas tarefas!

## 🎯 Funcionalidades Principais

### ✅ Sistema de Login/Registro
- Cadastro seguro com hash de senhas
- Login com email e senha
- Sessões seguras

### 📋 Gestão de Tarefas
- **Criar**: Título, descrição, tipo, horários
- **Editar**: Modificar qualquer campo
- **Excluir**: Remover tarefas desnecessárias
- **Concluir**: Marcar como finalizada

### 🏷️ Tipos de Tarefas
- **Diárias**: Tarefas do dia a dia
- **Semanais**: Planejamento semanal
- **Mensais**: Objetivos mensais

### ⏰ Sistema de Alarmes
- **Alarme de Início**: 5 minutos antes da tarefa
- **Alarme de Fim**: Quando a tarefa deve terminar
- **Som**: Beep sonoro automático
- **Visual**: Modal com informações da tarefa

### 🎨 Interface Responsiva
- **Desktop**: Layout completo com sidebar
- **Mobile**: Interface adaptada para toque
- **Cores**: Status visual das tarefas
- **Filtros**: Visualizar por categoria

## 📱 Como Usar

### Primeira Vez
1. **Registrar**: Crie sua conta com nome, email e senha
2. **Login**: Entre com suas credenciais
3. **Primeira Tarefa**: Use o formulário lateral para criar

### Criando Tarefas
1. **Título**: Nome da tarefa (obrigatório)
2. **Descrição**: Detalhes opcionais
3. **Tipo**: Diária, Semanal ou Mensal
4. **Início**: Data e hora de início
5. **Fim**: Data e hora de término
6. **Salvar**: Clique em "Adicionar Tarefa"

### Gerenciando Tarefas
- **✏️ Editar**: Modificar informações
- **✅ Concluir**: Marcar como feita
- **🗑️ Excluir**: Remover permanentemente
- **🔍 Filtrar**: Ver por categoria

### Alarmes
- **Automático**: Sistema verifica a cada 30 segundos
- **Início**: Notifica 5 minutos antes
- **Fim**: Notifica no horário de término
- **Som**: Beep automático (pode ser desabilitado pelo navegador)

## 🎨 Códigos de Cores

### Status das Tarefas
- 🟡 **Amarelo**: Pendente (ainda não começou)
- 🔵 **Azul**: Em Andamento (já iniciou)
- 🟢 **Verde**: Concluída (finalizada)
- 🔴 **Vermelho**: Atrasada (passou do prazo)

### Tipos de Tarefas
- 🟢 **Verde**: Diárias
- 🟡 **Amarelo**: Semanais  
- 🔵 **Azul**: Mensais

## 🔧 Personalização

### Alterar Cores
Edite `static/css/style.css`:
```css
:root {
    --primary-color: #0d6efd;    /* Azul principal */
    --success-color: #198754;    /* Verde sucesso */
    --warning-color: #ffc107;    /* Amarelo aviso */
    --danger-color: #dc3545;     /* Vermelho perigo */
}
```

### Alterar Intervalo de Alarmes
Edite `static/js/main.js`:
```javascript
// Verificar alarmes a cada 30 segundos (30000ms)
setInterval(checkAlarms, 30000);

// Alarme 5 minutos antes (5 * 60000ms)
const startAlarmTime = new Date(startTime.getTime() - 5 * 60000);
```

## 📊 Estatísticas de Uso

O sistema automaticamente:
- ✅ Calcula status das tarefas
- ⏰ Monitora horários
- 🔔 Envia notificações
- 💾 Salva no Supabase
- 🔒 Protege dados do usuário

## 🛡️ Segurança

### Dados Protegidos
- **Senhas**: Hash SHA-256
- **Sessões**: Flask sessions seguras
- **Banco**: Row Level Security (RLS)
- **API**: Validação de entrada

### Privacidade
- Cada usuário vê apenas suas tarefas
- Dados criptografados em trânsito
- Sem compartilhamento de informações

## 📞 Suporte Rápido

### Problemas Comuns

**Erro de conexão Supabase:**
```bash
# Verifique o arquivo .env
# Confirme URL e chave do Supabase
```

**Alarmes não funcionam:**
```bash
# Permita notificações no navegador
# Verifique se JavaScript está habilitado
```

**Layout quebrado:**
```bash
# Limpe cache do navegador (Ctrl+F5)
# Verifique conexão com internet (Bootstrap CDN)
```

### Comandos Úteis

```bash
# Testar aplicação
python test_app.py

# Executar em modo debug
python run.py

# Verificar logs
# Veja o terminal onde executou run.py
```

## 🎉 Pronto para Usar!

Sua aplicação está configurada e funcionando! 

**Próximos passos:**
1. Crie sua primeira conta
2. Adicione algumas tarefas de teste
3. Configure alarmes para testar
4. Personalize cores se desejar
5. Comece a organizar sua vida!

---

**Dica**: Mantenha a aplicação rodando em segundo plano para receber alarmes automáticos! 🔔