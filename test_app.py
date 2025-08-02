#!/usr/bin/env python3
"""
Script de teste para verificar se a aplicação está funcionando
Este script testa a aplicação sem precisar configurar o Supabase
"""

import sys
import os
from flask import Flask

def test_imports():
    """Testa se todas as importações estão funcionando"""
    print("🔍 Testando importações...")
    
    try:
        import flask
        print(f"✅ Flask {flask.__version__} - OK")
    except ImportError as e:
        print(f"❌ Erro ao importar Flask: {e}")
        return False
    
    try:
        import flask_cors
        print("✅ Flask-CORS - OK")
    except ImportError as e:
        print(f"❌ Erro ao importar Flask-CORS: {e}")
        return False
    
    try:
        import supabase
        print("✅ Supabase - OK")
    except ImportError as e:
        print(f"❌ Erro ao importar Supabase: {e}")
        return False
    
    try:
        from dotenv import load_dotenv
        print("✅ Python-dotenv - OK")
    except ImportError as e:
        print(f"❌ Erro ao importar python-dotenv: {e}")
        return False
    
    return True

def test_file_structure():
    """Testa se todos os arquivos necessários existem"""
    print("\n📁 Testando estrutura de arquivos...")
    
    required_files = [
        'app.py',
        'config.py',
        'requirements.txt',
        '.env',
        'templates/base.html',
        'templates/index.html',
        'templates/login.html',
        'templates/register.html',
        'static/css/style.css',
        'static/js/main.js',
        'static/js/tasks.js'
    ]
    
    missing_files = []
    
    for file_path in required_files:
        if os.path.exists(file_path):
            print(f"✅ {file_path}")
        else:
            print(f"❌ {file_path} - AUSENTE")
            missing_files.append(file_path)
    
    return len(missing_files) == 0

def test_config():
    """Testa se a configuração está funcionando"""
    print("\n⚙️ Testando configuração...")
    
    try:
        from config import Config
        print("✅ Arquivo config.py carregado")
        
        # Verificar se o arquivo .env existe
        if os.path.exists('.env'):
            print("✅ Arquivo .env encontrado")
        else:
            print("⚠️ Arquivo .env não encontrado - usando valores padrão")
        
        return True
    except Exception as e:
        print(f"❌ Erro na configuração: {e}")
        return False

def test_flask_app():
    """Testa se a aplicação Flask pode ser criada"""
    print("\n🌐 Testando aplicação Flask...")
    
    try:
        # Temporariamente desabilitar validação do Supabase
        os.environ['SUPABASE_URL'] = 'https://test.supabase.co'
        os.environ['SUPABASE_KEY'] = 'test_key'
        
        from app import app
        
        # Testar se a aplicação pode ser criada
        with app.test_client() as client:
            # Testar rota de login (deve redirecionar ou mostrar página)
            response = client.get('/login')
            if response.status_code in [200, 302]:
                print("✅ Aplicação Flask criada com sucesso")
                print(f"✅ Rota /login responde com status {response.status_code}")
                return True
            else:
                print(f"⚠️ Rota /login retornou status {response.status_code}")
                return False
                
    except Exception as e:
        print(f"❌ Erro ao criar aplicação Flask: {e}")
        return False

def main():
    """Função principal de teste"""
    print("🧪 TESTE DO ORGANIZADOR DE TAREFAS")
    print("=" * 50)
    
    tests = [
        ("Importações", test_imports),
        ("Estrutura de Arquivos", test_file_structure),
        ("Configuração", test_config),
        ("Aplicação Flask", test_flask_app)
    ]
    
    results = []
    
    for test_name, test_func in tests:
        print(f"\n📋 {test_name}")
        print("-" * 30)
        result = test_func()
        results.append((test_name, result))
    
    # Resumo dos resultados
    print("\n" + "=" * 50)
    print("📊 RESUMO DOS TESTES")
    print("=" * 50)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASSOU" if result else "❌ FALHOU"
        print(f"{test_name}: {status}")
        if result:
            passed += 1
    
    print(f"\nResultado: {passed}/{total} testes passaram")
    
    if passed == total:
        print("\n🎉 Todos os testes passaram!")
        print("✅ A aplicação está pronta para uso")
        print("\n📝 Próximos passos:")
        print("1. Configure o Supabase seguindo CONFIGURACAO_SUPABASE.md")
        print("2. Execute: python run.py")
        print("3. Acesse: http://localhost:5000")
    else:
        print(f"\n⚠️ {total - passed} teste(s) falharam")
        print("📝 Verifique os erros acima e corrija antes de continuar")
        return 1
    
    return 0

if __name__ == '__main__':
    sys.exit(main())