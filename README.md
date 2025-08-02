# 📋 Organizador de Tarefas Web

Um sistema web responsivo para organização de tarefas diárias, semanais e mensais, desenvolvido em Python (Flask) com interface em português e integração com Supabase.

## ✨ Funcionalidades

- 🔐 **Sistema de Login/Registro**: Autenticação segura com hash de senhas
- 📱 **Interface Responsiva**: Design adaptável para desktop e mobile
- 📅 **Gestão de Tarefas**: Criar, editar, excluir e marcar tarefas como concluídas
- 🏷️ **Categorização**: Tarefas diárias, semanais e mensais
- ⏰ **Sistema de Alarmes**: Notificações sonoras para início e fim de tarefas
- 🔔 **Notificações**: Toast notifications para feedback do usuário
- 🎯 **Filtros**: Visualizar tarefas por categoria
- 💾 **Banco de Dados**: Armazenamento seguro no Supabase

## 🛠️ Tecnologias Utilizadas

### Backend
- **Python 3.8+**
- **Flask** - Framework web
- **Supabase** - Banco de dados PostgreSQL na nuvem
- **Flask-CORS** - Suporte a CORS

### Frontend
- **HTML5** - Estrutura das páginas
- **CSS3** - Estilização responsiva
- **JavaScript ES6+** - Interatividade
- **Bootstrap 5** - Framework CSS
- **Font Awesome** - Ícones

## 📦 Instalação

### 1. Pré-requisitos
- Python 3.8 ou superior
- Conta no [Supabase](https://supabase.com)

### 2. Clone o repositório
```bash
git clone <url-do-repositorio>
cd projeto_organizador_web
```

### 3. Instale as dependências
```bash
pip install -r requirements.txt
```

### 4. Configure o Supabase

#### 4.1. Crie um projeto no Supabase
1. Acesse [supabase.com](https://supabase.com)
2. Crie uma nova conta ou faça login
3. Crie um novo projeto
4. Anote a URL e a chave pública do projeto

#### 4.2. Configure o banco de dados
1. No painel do Supabase, vá para "SQL Editor"
2. Execute o script `supabase_setup.sql` para criar as tabelas

### 5. Configure as variáveis de ambiente
```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite o arquivo .env com suas credenciais do Supabase
```

Edite o arquivo `.env` com suas credenciais:
```env
SECRET_KEY=sua_chave_secreta_muito_segura_aqui
FLASK_DEBUG=True
FLASK_HOST=0.0.0.0
FLASK_PORT=5000

SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_KEY=sua_chave_publica_do_supabase
```

### 6. Execute a aplicação
```bash
python app.py
```

A aplicação estará disponível em: `http://localhost:5000`

## 🚀 Como Usar

### 1. Primeiro Acesso
1. Acesse `http://localhost:5000`
2. Clique em "Criar Conta"
3. Preencha seus dados e crie uma conta
4. Faça login com suas credenciais

### 2. Gerenciando Tarefas

#### Criar Nova Tarefa
1. No painel lateral esquerdo, preencha o formulário "Nova Tarefa"
2. Defina título, descrição, tipo (diária/semanal/mensal)
3. Configure data/hora de início e fim
4. Clique em "Adicionar Tarefa"

#### Visualizar Tarefas
- Todas as tarefas aparecem no painel principal
- Use os filtros no painel lateral para ver por categoria
- Tarefas são coloridas por status:
  - 🟡 **Pendente**: Ainda não iniciada
  - 🔵 **Em Andamento**: Já iniciou mas não terminou
  - 🟢 **Concluída**: Finalizada pelo usuário
  - 🔴 **Atrasada**: Passou do prazo sem ser concluída

#### Editar/Excluir Tarefas
- Clique no botão ✏️ para editar uma tarefa
- Clique no botão 🗑️ para excluir uma tarefa
- Clique no botão ✅ para marcar como concluída

### 3. Sistema de Alarmes
- O sistema verifica automaticamente os horários das tarefas
- **Alarme de Início**: Notifica 5 minutos antes da tarefa começar
- **Alarme de Fim**: Notifica quando a tarefa deve terminar
- Alarmes incluem som e modal visual

## 📁 Estrutura do Projeto

```
projeto_organizador_web/
├── app.py                 # Aplicação Flask principal
├── config.py             # Configurações da aplicação
├── requirements.txt      # Dependências Python
├── supabase_setup.sql   # Script de configuração do banco
├── .env.example         # Exemplo de variáveis de ambiente
├── README.md            # Este arquivo
├── templates/           # Templates HTML
│   ├── base.html        # Template base
│   ├── index.html       # Página principal
│   ├── login.html       # Página de login
│   └── register.html    # Página de registro
└── static/              # Arquivos estáticos
    ├── css/
    │   └── style.css    # Estilos personalizados
    └── js/
        ├── main.js      # JavaScript principal
        └── tasks.js     # Gerenciamento de tarefas
```

## 🔧 Configuração Avançada

### Variáveis de Ambiente
- `SECRET_KEY`: Chave secreta para sessões Flask
- `FLASK_DEBUG`: Modo debug (True/False)
- `FLASK_HOST`: Host do servidor (padrão: 0.0.0.0)
- `FLASK_PORT`: Porta do servidor (padrão: 5000)
- `SUPABASE_URL`: URL do seu projeto Supabase
- `SUPABASE_KEY`: Chave pública do Supabase

### Personalização
- **Cores**: Edite as variáveis CSS em `static/css/style.css`
- **Alarmes**: Modifique os intervalos em `static/js/main.js`
- **Layout**: Ajuste os templates em `templates/`

## 🐛 Solução de Problemas

### Erro de Conexão com Supabase
- Verifique se as credenciais no `.env` estão corretas
- Confirme se o projeto Supabase está ativo
- Verifique se as tabelas foram criadas corretamente

### Alarmes Não Funcionam
- Verifique se o navegador permite notificações
- Confirme se o JavaScript está habilitado
- Teste em um navegador diferente

### Problemas de Layout
- Limpe o cache do navegador
- Verifique se o Bootstrap está carregando
- Teste em modo responsivo

## 📱 Compatibilidade

### Navegadores Suportados
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Dispositivos
- Desktop (Windows, macOS, Linux)
- Tablets (iOS, Android)
- Smartphones (iOS, Android)

## 🔒 Segurança

- Senhas são criptografadas com SHA-256
- Sessões seguras com Flask
- Validação de dados no frontend e backend
- Proteção contra SQL injection via Supabase
- CORS configurado adequadamente

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Se você encontrar problemas ou tiver dúvidas:

1. Verifique a seção "Solução de Problemas" acima
2. Consulte a documentação do [Supabase](https://supabase.com/docs)
3. Abra uma issue no repositório

---

Desenvolvido com ❤️ em Python e Flask