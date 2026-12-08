// Carrega as variaveis do arquivo .env antes de iniciar a aplicação
require('dotenv').config();

// Importar o Expess, respondavel pelo servidor HTTP
const express = require('express');

// Importa o Cross para permitir requisicoes do FRONT-END
const cors = require('cors');

// Importa as rotas de produtos 
const produtosRoutes = require('./routes/produtoRoutes');

// Importa as rotas de produtos 
const usuariosRoutes = require('./routes/usuarioRoutes');

// cria a aplicação Express
const app = express();

// Permite requisicoes de origens diferentes durante o desenvolvimento
app.use(cors());

// Permite que o servidor interprete corpos de requisições em json
app.use(express.json());

// Disponibilza os aquivos HTML, CSS E JS da pasta public
app.use(express.static('public'));

// define o caminho base da API para todas as rotas de produtos
app.use('/api/produtos', produtosRoutes);

// define o caminho base da API para todas as rotas de usuarios
app.use('/api/usuarios', usuariosRoutes);

//Rota simples para verificar se a API esta funcionando
app.get('/api', (req, res) => {
    res.json({
        Mensagem: 'Api de produtos funcionando'
    })
})

//define a porta pelo .env ou utiliza a 300 como padrao
const port = process.env.PORT || 3000;

//Inciar o servidor e mostrar o endereço no terminal
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
})