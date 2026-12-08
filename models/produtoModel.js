//Importa o pool de conexoes com mysql
const db = require('../config/database');//definir todas as consultas relacionaisq
const ProdutoModel = {

    // async (assincrona) = permite iniciar uma tarefa e 
    // continua executando outras instruçoes enquianto espera terminar

    // sync (sincrona) = executa uma por fez a cada termino
    async listarTodos() {
        // busca produtos cadastrado (select)
        const [linhas] = await db.query(
            'SELECT id, nome, preco, criado_em FROM produtos ORDER BY id DESC'
        );
        return linhas; //delvolve lista 
    },

    async buscarPorID(id){
        const [linhas] = await db.query(
            'SELECT id, nome, descricao, preco, criado_em FROM produtos WHERE id = ?',
            [id] // o ? rescreve o valor do id
        );
        return linhas[0]; //retorna o primeiro resultado
    },

    async criar(produto){
        const { nome, descricao, preco} = produto;
        const [resultado] = await db.query (
            'INSERT INTO produtos (nome, descricao, preco) VALUES (?, ?, ?)',
            [nome, descricao || null, preco] //envia valores separados
        )
        return resultado.insertId; //retorna id pelo mysql
    },

    async atualizar(id, produto){
        const {nome, descricao, preco} = produto //extra novos dados
        const [resultado] = await db.query(
            'UPDATE produtos SET nome = ?, descricao = ?, preco = ? WHERE id = ?',
            [nome, descricao || null, preco, id]
        ) 
        return resultado.affectedRows // linhas afetadas apos ação
    },

    async excluir(id) {
        const [resultado] = await db.query(
            'DELETE FROM produtos WHERE id = ?',
            [id]
        );
        return resultado.affectedRows;
    }
}
module.exports = ProdutoModel;