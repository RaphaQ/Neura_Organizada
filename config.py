import os
from dotenv import load_dotenv

# Carregar variáveis de ambiente do arquivo .env
load_dotenv()

class Config:
    """Configurações da aplicação"""
    
    # Configurações do Flask
    # Em produção, usar variáveis de ambiente; em desenvolvimento, usar valores padrão
    SECRET_KEY = os.environ.get('SECRET_KEY') or "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hcG1qYW1temljdXlkZWJrbGd2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MTkwMjE2OCwiZXhwIjoyMDY3NDc4MTY4fQ.BuJgab5OXgQOm1cGZ-k2-xr2eB4CKKr354wUpWB8CK8"
    
    # Configurações do Supabase
    SUPABASE_URL = os.environ.get('SUPABASE_URL') or "https://mapmjammzicuydebklgv.supabase.co"
    SUPABASE_KEY = os.environ.get('SUPABASE_KEY') or "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hcG1qYW1temljdXlkZWJrbGd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5MDIxNjgsImV4cCI6MjA2NzQ3ODE2OH0.GDSwSumdiGOOPf1n6QedZIyE3bz7kySPHBMuGBmkZus"
    
    # Configurações de desenvolvimento
    DEBUG = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    
    # Configurações de servidor
    HOST = os.environ.get('FLASK_HOST', '0.0.0.0')
    PORT = int(os.environ.get('PORT', os.environ.get('FLASK_PORT', 5000)))
    
    @staticmethod
    def validate_config():
        """Valida se todas as configurações necessárias estão presentes"""
        required_vars = ['SUPABASE_URL', 'SUPABASE_KEY']
        missing_vars = []
        
        for var in required_vars:
            if not os.environ.get(var):
                missing_vars.append(var)
        
        if missing_vars:
            raise ValueError(f"Variáveis de ambiente obrigatórias não encontradas: {', '.join(missing_vars)}")
        
        return True