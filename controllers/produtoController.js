const ProdutoModel = require('../models/produtoModel')

//agrupa as funçoes que atendem as requisicoes http
const ProdutoController = {
    //GET / API / Produtos - lista
    async listar(req, res) {
        try {
            const produtos = await ProdutoModel.listarTodos(); //consulta model
            return res.status(200).json(produtos); //responde com json
        }catch(erro){
            console.error('Erro meu casca de bala: ', erro); //registra erro
            return res.status(500).json({
                Mensagem: 'Erro ao consultar produto'
            });
        }
    },
    //GET / API/ Produtos /:id - consulta um produto especifico
    async buscarPorID(req, res){
        try{
            const id = Number(req.params.id); // converter paramentro em numero
            if(!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    Mensagem: 'id inavlido'
                });
            }

            const produto = await ProdutoModel.buscarPorID(id);
            if(!produto) {
                return res.status(404).json({
                    Mensagem: 'produto não encontrado'
                })
            }

            return res.status(200).json(produto)

        }catch(error){
            console.error('Erro na busca do produto', error);
            return res.status(500).json({
                Mensagem: 'Erro ao consultar o produto'
            })
        }
    },

    async criar(req, res){
        try{
            const {nome, descricao,preco} = req.body; //le os dados enviados
            const precoNumero = Number(preco);

            if(!nome || !String(nome).trim() || preco === undefined ||
            preco === '' || !Number.isFinite(precoNumero) || precoNumero < 0) {
                return res.status(400).json({
                    Mensagem: 'informe valores validos'
                });
            }

            const id = await ProdutoModel.criar({
                nome: String(nome).trim(),
                descricao: descricao ? String(descricao).trim() : null, //if ternário
                preco: precoNumero
            });

            return res.status(201).json({
                Mensagem: 'produto cadastrado com sucesso', id
            });

        }catch(error){
            console.error('Erro ao cadastrar produto', error)
            return res.status(500).json({
                Mensagem: 'Erro ao cadastrar'
            })
        }
    },

    async atualizar(req, res) {
        try {
            const id = Number(req.params.id);
            const { nome, descricao, preco } = req.body;

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    Mensagem: 'ID inválido'
                });
            }

            const precoNumero = Number(preco);

            if (!nome || !String(nome).trim() ||
                preco === undefined || preco === '' ||
                !Number.isFinite(precoNumero) || precoNumero < 0) {
                return res.status(400).json({
                    Mensagem: 'Informe valores válidos'
                });
            }

            const resultado = await ProdutoModel.atualizar(id, {
                nome: String(nome).trim(),
                descricao: descricao ? String(descricao).trim() : null,
                preco: precoNumero
            });

            if (resultado === 0) {
                return res.status(404).json({
                    Mensagem: 'Produto não encontrado'
                });
            }

            return res.status(200).json({
                Mensagem: 'Produto atualizado com sucesso'
            });

        } catch (error) {
            console.error('Erro ao atualizar produto:', error);
            return res.status(500).json({
                Mensagem: 'Erro ao atualizar produto'
            });
        }
    },

    // Excluir produto
    async excluir(req, res) {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    Mensagem: 'ID inválido'
                });
            }

            const resultado = await ProdutoModel.excluir(id);

            if (resultado === 0) {
                return res.status(404).json({
                    Mensagem: 'Produto não encontrado'
                });
            }

            return res.status(200).json({
                Mensagem: 'Produto excluído com sucesso'
            });

        } catch (error) {
            console.error('Erro ao excluir produto:', error);
            return res.status(500).json({
                Mensagem: 'Erro ao excluir produto'
            });
        }
    }
}

module.exports = ProdutoController