from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from flask_cors import CORS
import os
from datetime import datetime, timedelta
import hashlib
from supabase import create_client, Client
import json
from config import Config

app = Flask(__name__)

# Carregar configurações
try:
    Config.validate_config()
    app.config.from_object(Config)
    app.secret_key = Config.SECRET_KEY
except ValueError as e:
    print(f"Erro de configuração: {e}")
    print("Por favor, configure as variáveis de ambiente necessárias.")
    exit(1)

CORS(app)

# Configuração do Supabase
try:
    supabase: Client = create_client("https://mapmjammzicuydebklgv.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hcG1qYW1temljdXlkZWJrbGd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5MDIxNjgsImV4cCI6MjA2NzQ3ODE2OH0.GDSwSumdiGOOPf1n6QedZIyE3bz7kySPHBMuGBmkZus")
    print("✅ Conectado ao Supabase com sucesso!")
except Exception as e:
    print(f"❌ Erro ao conectar com Supabase: {e}")
    print("Verifique suas credenciais do Supabase no arquivo .env")
    supabase = None

def hash_password(password):
    """Cria hash da senha para segurança"""
    return hashlib.sha256(password.encode()).hexdigest()

@app.route('/')
def index():
    """Página principal - redireciona para login se não autenticado"""
    if 'user_id' not in session:
        return redirect(url_for('login'))
    return render_template('index.html')

@app.route('/login')
def login():
    """Página de login"""
    return render_template('login.html')

@app.route('/register')
def register():
    """Página de registro"""
    return render_template('register.html')

@app.route('/api/register', methods=['POST'])
def api_register():
    """API para registrar novo usuário"""
    try:
        data = request.get_json()
        nome = data.get('nome')
        email = data.get('email')
        senha = data.get('senha')
        
        if not all([nome, email, senha]):
            return jsonify({'success': False, 'message': 'Todos os campos são obrigatórios'})
        
        # Verificar se usuário já existe
        result = supabase.table('usuarios').select('*').eq('email', email).execute()
        if result.data:
            return jsonify({'success': False, 'message': 'Email já cadastrado'})
        
        # Criar novo usuário
        senha_hash = hash_password(senha)
        user_data = {
            'nome': nome,
            'email': email,
            'senha': senha_hash,
            'created_at': datetime.now().isoformat()
        }
        
        result = supabase.table('usuarios').insert(user_data).execute()
        
        if result.data:
            return jsonify({'success': True, 'message': 'Usuário cadastrado com sucesso'})
        else:
            return jsonify({'success': False, 'message': 'Erro ao cadastrar usuário'})
            
    except Exception as e:
        return jsonify({'success': False, 'message': f'Erro interno: {str(e)}'})

@app.route('/api/login', methods=['POST'])
def api_login():
    """API para login do usuário"""
    try:
        data = request.get_json()
        email = data.get('email')
        senha = data.get('senha')
        
        if not all([email, senha]):
            return jsonify({'success': False, 'message': 'Email e senha são obrigatórios'})
        
        # Verificar credenciais
        senha_hash = hash_password(senha)
        result = supabase.table('usuarios').select('*').eq('email', email).eq('senha', senha_hash).execute()
        
        if result.data:
            user = result.data[0]
            session['user_id'] = user['id']
            session['user_nome'] = user['nome']
            return jsonify({'success': True, 'message': 'Login realizado com sucesso'})
        else:
            return jsonify({'success': False, 'message': 'Email ou senha incorretos'})
            
    except Exception as e:
        return jsonify({'success': False, 'message': f'Erro interno: {str(e)}'})

@app.route('/api/logout', methods=['POST'])
def api_logout():
    """API para logout do usuário"""
    session.clear()
    return jsonify({'success': True, 'message': 'Logout realizado com sucesso'})

@app.route('/api/tarefas', methods=['GET'])
def get_tarefas():
    """API para buscar tarefas do usuário"""
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Usuário não autenticado'})
    
    try:
        user_id = session['user_id']
        result = supabase.table('tarefas').select('*').eq('user_id', user_id).order('data_inicio').execute()
        
        return jsonify({'success': True, 'tarefas': result.data})
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Erro ao buscar tarefas: {str(e)}'})

@app.route('/api/tarefas', methods=['POST'])
def create_tarefa():
    """API para criar nova tarefa"""
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Usuário não autenticado'})
    
    try:
        data = request.get_json()
        user_id = session['user_id']
        
        tarefa_data = {
            'user_id': user_id,
            'titulo': data.get('titulo'),
            'descricao': data.get('descricao', ''),
            'data_inicio': data.get('data_inicio'),
            'data_fim': data.get('data_fim'),
            'tipo': data.get('tipo', 'diaria'),  # diaria, semanal, mensal
            'status': 'pendente',
            'created_at': datetime.now().isoformat()
        }
        
        result = supabase.table('tarefas').insert(tarefa_data).execute()
        
        if result.data:
            return jsonify({'success': True, 'message': 'Tarefa criada com sucesso', 'tarefa': result.data[0]})
        else:
            return jsonify({'success': False, 'message': 'Erro ao criar tarefa'})
            
    except Exception as e:
        return jsonify({'success': False, 'message': f'Erro interno: {str(e)}'})

@app.route('/api/tarefas/<int:tarefa_id>', methods=['PUT'])
def update_tarefa(tarefa_id):
    """API para atualizar tarefa"""
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Usuário não autenticado'})
    
    try:
        data = request.get_json()
        user_id = session['user_id']
        
        # Verificar se a tarefa pertence ao usuário
        result = supabase.table('tarefas').select('*').eq('id', tarefa_id).eq('user_id', user_id).execute()
        
        if not result.data:
            return jsonify({'success': False, 'message': 'Tarefa não encontrada'})
        
        # Atualizar tarefa
        update_data = {}
        if 'titulo' in data:
            update_data['titulo'] = data['titulo']
        if 'descricao' in data:
            update_data['descricao'] = data['descricao']
        if 'data_inicio' in data:
            update_data['data_inicio'] = data['data_inicio']
        if 'data_fim' in data:
            update_data['data_fim'] = data['data_fim']
        if 'status' in data:
            update_data['status'] = data['status']
        if 'tipo' in data:
            update_data['tipo'] = data['tipo']
        
        update_data['updated_at'] = datetime.now().isoformat()
        
        result = supabase.table('tarefas').update(update_data).eq('id', tarefa_id).execute()
        
        return jsonify({'success': True, 'message': 'Tarefa atualizada com sucesso'})
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Erro interno: {str(e)}'})

@app.route('/api/tarefas/<int:tarefa_id>', methods=['DELETE'])
def delete_tarefa(tarefa_id):
    """API para deletar tarefa"""
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Usuário não autenticado'})
    
    try:
        user_id = session['user_id']
        
        # Verificar se a tarefa pertence ao usuário
        result = supabase.table('tarefas').select('*').eq('id', tarefa_id).eq('user_id', user_id).execute()
        
        if not result.data:
            return jsonify({'success': False, 'message': 'Tarefa não encontrada'})
        
        # Deletar tarefa
        result = supabase.table('tarefas').delete().eq('id', tarefa_id).execute()
        
        return jsonify({'success': True, 'message': 'Tarefa deletada com sucesso'})
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Erro interno: {str(e)}'})

@app.route('/api/user-info')
def get_user_info():
    """API para obter informações do usuário logado"""
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Usuário não autenticado'})
    
    return jsonify({
        'success': True,
        'user': {
            'id': session['user_id'],
            'nome': session['user_nome']
        }
    })

if __name__ == '__main__':
    # Para desenvolvimento local
    app.run(debug=Config.DEBUG, host=Config.HOST, port=Config.PORT)
else:
    # Para produção (Render, Heroku, etc.)
    # O servidor WSGI (gunicorn) irá usar esta instância
    pass