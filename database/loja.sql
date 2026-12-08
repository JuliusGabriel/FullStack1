-- cria um banco de dados caso ele ainda nao exista
CREATE DATABASE IF NOT EXISTS loja
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Selecionar o banco que vai receber a tabelas
USE loja;

-- Criar a tabela de produtos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10, 2) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserir registros
INSERT INTO produtos (nome, descricao, preco) VALUES
('teclado', 'teclado usb', 89.90),
('Mouse', 'Mouse optico', 49.90),
('Monitor', 'Monitor 24 polegadas', 799.90);

INSERT INTO usuarios (nome, email, senha) VALUES
('Admin', 'admin@example.com', 'senha123'),
('User', 'user@example.com', 'senha456'),
('Guest', 'guest@example.com', 'senha789');