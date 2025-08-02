-- Script SQL para configurar as tabelas no Supabase

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de tarefas
CREATE TABLE IF NOT EXISTS tarefas (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    data_inicio TIMESTAMP WITH TIME ZONE NOT NULL,
    data_fim TIMESTAMP WITH TIME ZONE NOT NULL,
    tipo VARCHAR(50) NOT NULL DEFAULT 'diaria' CHECK (tipo IN ('diaria', 'semanal', 'mensal')),
    status VARCHAR(50) NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'em_andamento', 'concluida')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_tarefas_user_id ON tarefas(user_id);
CREATE INDEX IF NOT EXISTS idx_tarefas_data_inicio ON tarefas(data_inicio);
CREATE INDEX IF NOT EXISTS idx_tarefas_status ON tarefas(status);
CREATE INDEX IF NOT EXISTS idx_tarefas_tipo ON tarefas(tipo);
CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para atualizar updated_at
CREATE TRIGGER update_usuarios_updated_at 
    BEFORE UPDATE ON usuarios 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tarefas_updated_at 
    BEFORE UPDATE ON tarefas 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Políticas de segurança RLS (Row Level Security)
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE tarefas ENABLE ROW LEVEL SECURITY;

-- Política para usuários - cada usuário só pode ver/editar seus próprios dados
CREATE POLICY "Usuários podem ver apenas seus próprios dados" ON usuarios
    FOR ALL USING (auth.uid()::text = id::text);

-- Política para tarefas - cada usuário só pode ver/editar suas próprias tarefas
CREATE POLICY "Usuários podem ver apenas suas próprias tarefas" ON tarefas
    FOR ALL USING (auth.uid()::text = user_id::text);

-- Comentários nas tabelas
COMMENT ON TABLE usuarios IS 'Tabela de usuários do sistema';
COMMENT ON TABLE tarefas IS 'Tabela de tarefas dos usuários';

COMMENT ON COLUMN usuarios.nome IS 'Nome completo do usuário';
COMMENT ON COLUMN usuarios.email IS 'Email único do usuário para login';
COMMENT ON COLUMN usuarios.senha IS 'Hash da senha do usuário';

COMMENT ON COLUMN tarefas.user_id IS 'ID do usuário proprietário da tarefa';
COMMENT ON COLUMN tarefas.titulo IS 'Título da tarefa';
COMMENT ON COLUMN tarefas.descricao IS 'Descrição detalhada da tarefa';
COMMENT ON COLUMN tarefas.data_inicio IS 'Data e hora de início da tarefa';
COMMENT ON COLUMN tarefas.data_fim IS 'Data e hora de fim da tarefa';
COMMENT ON COLUMN tarefas.tipo IS 'Tipo da tarefa: diaria, semanal ou mensal';
COMMENT ON COLUMN tarefas.status IS 'Status da tarefa: pendente, em_andamento ou concluida';