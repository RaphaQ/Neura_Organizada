#!/usr/bin/env python3
"""
Script de inicialização do Organizador de Tarefas
"""

import os
import sys
from app import app, Config

def check_environment():
    """Verifica se o ambiente está configurado corretamente"""
    print("🔍 Verificando configuração do ambiente...")
    
    # Verificar se o arquivo .env existe
    if not os.path.exists('.env'):
        print("❌ Arquivo .env não encontrado!")
        print("📝 Copie o arquivo .env.example para .env e configure suas credenciais:")
        print("   cp .env.example .env")
        return False
    
    # Verificar variáveis obrigatórias
    try:
        Config.validate_config()
        print("✅ Configuração do ambiente OK!")
        return True
    except ValueError as e:
        print(f"❌ {e}")
        print("📝 Edite o arquivo .env e configure as variáveis necessárias.")
        return False

def show_startup_info():
    """Mostra informações de inicialização"""
    print("\n" + "="*60)
    print("📋 ORGANIZADOR DE TAREFAS WEB")
    print("="*60)
    print(f"🌐 Servidor: http://{Config.HOST}:{Config.PORT}")
    print(f"🔧 Modo Debug: {'Ativado' if Config.DEBUG else 'Desativado'}")
    print(f"🗄️  Supabase: {Config.SUPABASE_URL}")
    print("="*60)
    print("📖 Como usar:")
    print("   1. Acesse o endereço acima no seu navegador")
    print("   2. Crie uma conta ou faça login")
    print("   3. Comece a organizar suas tarefas!")
    print("="*60)
    print("⏹️  Para parar o servidor: Ctrl+C")
    print("="*60 + "\n")

def main():
    """Função principal"""
    print("🚀 Iniciando Organizador de Tarefas...")
    
    # Verificar ambiente
    if not check_environment():
        sys.exit(1)
    
    # Mostrar informações
    show_startup_info()
    
    # Iniciar aplicação
    try:
        app.run(
            debug=Config.DEBUG,
            host=Config.HOST,
            port=Config.PORT,
            use_reloader=Config.DEBUG
        )
    except KeyboardInterrupt:
        print("\n👋 Servidor parado pelo usuário.")
    except Exception as e:
        print(f"\n❌ Erro ao iniciar servidor: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()