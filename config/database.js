// Importa o pacote de MySQL]
const mysql = require('mysql2/promise');

//carregar variaveis de am biente
require('dotenv').config();

// Criar um pool de conexões para reutilizar conexções com mysql
const pool = mysql.createPool({
    host: process.env.DB_HOST, //endereço server
    port: Number(process.env.DB_PORT), //poeta server
    user: process.env.DB_USER, //usuario server
    password: process.env.DB_PASSWORD, //senha server
    database: process.env.DB_NAME, // nome sevrer
    waitForConnections: true, //aguarda a conexão ficar disponivel
    connectionLimit: 10, //limita entrada
    queueLimit: 0  //sem limites para fila de requesiçoes
})

//exporta o pool para os models possam executar o sql
module.exports = pool;