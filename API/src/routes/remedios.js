const express = require('express');
const RemedioController = require('../controller/remedios');
;

class RemedioRouter {
    /**
     * @param {object} conn - Conexão com o MySQL
     */
    constructor(conn) {
        this.router = express.Router();
        this.controller = new RemedioController(conn);

        this.registerRoutes();
    }

    /**
     * Registra todas as rotas relacionadas a Remédios.
     */
    registerRoutes() {
        this.router.get('/buscarPorId/:idRemedio', this.buscarPorId.bind(this));
        this.router.get('/buscarPorUsuario/:idUsuario', this.buscarPorUsuario.bind(this));
        this.router.post('/inserir', this.inserir.bind(this));
        this.router.put('/atualizar', this.atualizar.bind(this));
        this.router.delete('/deletar', this.deletar.bind(this));
    }

    /** ================== HANDLERS ================== **/
    /**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
    async buscarPorId(req, res) {
        const response = await this.controller.buscar(req.params);
        return res.json(response);
    }
    /**
* @param {import("express").Request} req
* @param {import("express").Response} res
*/
    async buscarPorUsuario(req, res) {
        const response = await this.controller.buscarPorUsuario(req.params);
        return res.json(response);
    }

    async inserir(req, res) {
        console.log('sera que realmetne estou aqui?');
        console.log(req.body);

        const response = await this.controller.inserirRemedio(req.body);
        if ('err' in response){
            res.statusCode = 400;
        }
        return res.json(response);
    }

    async atualizar(req, res) {
        const response = await this.controller.atualizarRemedio(req.body);
        return res.json(response);
    }

    async deletar(req, res) {
        const response = await this.controller.deletarRemedio(req.body);
        return res.json(response);
    }

    /**
     * Retorna o router configurado.
     */
    getRouter() {
        return this.router;
    }
}

module.exports = RemedioRouter;
