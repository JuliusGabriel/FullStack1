CREATE DATABASE IF NOT EXISTS usuarios;
USE usuarios;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    senha VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uq_usuarios_email UNIQUE (email)
);

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    emoji VARCHAR(10) NOT NULL,

    CONSTRAINT uq_produtos_nome UNIQUE (nome)
);

CREATE TABLE IF NOT EXISTS favoritos (
    usuario_id INT NOT NULL,
    produto_id INT NOT NULL,

    PRIMARY KEY (usuario_id, produto_id),

    CONSTRAINT fk_favoritos_usuario
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_favoritos_produto
        FOREIGN KEY (produto_id)
        REFERENCES produtos(id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS carrinho (
    usuario_id INT NOT NULL,
    produto_id INT NOT NULL,
    tamanho VARCHAR(10) NOT NULL,
    quantidade INT NOT NULL DEFAULT 1,

    PRIMARY KEY (usuario_id, produto_id, tamanho),

    CONSTRAINT fk_carrinho_usuario
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_carrinho_produto
        FOREIGN KEY (produto_id)
        REFERENCES produtos(id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    frete DECIMAL(10,2) NOT NULL DEFAULT 0,
    desconto DECIMAL(10,2) NOT NULL DEFAULT 0,
    total DECIMAL(10,2) NOT NULL,
    cupom VARCHAR(30) NULL,
    forma_pagamento VARCHAR(20) NOT NULL,
    cep CHAR(8) NOT NULL,
    rua VARCHAR(150) NOT NULL,
    numero VARCHAR(10) NOT NULL,
    complemento VARCHAR(80) NULL,
    bairro VARCHAR(80) NOT NULL,
    cidade VARCHAR(80) NOT NULL,
    estado CHAR(2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Confirmado',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_pedidos_usuario
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS pedido_itens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id INT NOT NULL,
    produto_id INT NOT NULL,
    nome_produto VARCHAR(100) NOT NULL,
    tamanho VARCHAR(10) NOT NULL,
    quantidade INT NOT NULL,
    preco_unitario DECIMAL(10,2) NOT NULL,

    CONSTRAINT fk_pedido_itens_pedido
        FOREIGN KEY (pedido_id)
        REFERENCES pedidos(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_pedido_itens_produto
        FOREIGN KEY (produto_id)
        REFERENCES produtos(id)
);

CREATE TABLE IF NOT EXISTS cupons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    codigo VARCHAR(30) NOT NULL,
    percentual DECIMAL(5,2) NOT NULL DEFAULT 10.00,
    usado TINYINT(1) NOT NULL DEFAULT 0,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    usado_em DATETIME NULL,
    pedido_id INT NULL,

    CONSTRAINT uq_cupons_usuario_codigo
        UNIQUE (usuario_id, codigo),

    CONSTRAINT fk_cupons_usuario
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_cupons_pedido
        FOREIGN KEY (pedido_id)
        REFERENCES pedidos(id)
        ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS avaliacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    produto_id INT NOT NULL,
    nota TINYINT NOT NULL,
    comentario VARCHAR(500) NULL,
    avaliado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uq_avaliacoes_usuario_produto
        UNIQUE (usuario_id, produto_id),

    CONSTRAINT chk_avaliacoes_nota
        CHECK (nota BETWEEN 1 AND 5),

    CONSTRAINT fk_avaliacoes_usuario
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_avaliacoes_produto
        FOREIGN KEY (produto_id)
        REFERENCES produtos(id)
        ON DELETE CASCADE
);


meu trabalho fullstack 

banco de dados 


<img width="554" height="295" alt="Captura de tela 2026-12-08 142249" src="https://github.com/user-attachments/assets/611c3ddf-0a89-4036-98f6-7d466dc64e99" />


<img width="493" height="163" alt="Captura de tela 2026-12-08 144111" src="https://github.com/user-attachments/assets/fcc387b0-6f88-43a5-8d67-0281c20e4652" />

imagem da tela de login 


<img width="382" height="382" alt="image" src="https://github.com/user-attachments/assets/1869374d-8ccc-4b83-99ab-3716af9e8794" />

imagem do get funcionando

<img width="404" height="434" alt="Captura de tela 2026-12-08 153245" src="https://github.com/user-attachments/assets/138ddceb-d79f-415e-9037-9a2b47323ac9" />
