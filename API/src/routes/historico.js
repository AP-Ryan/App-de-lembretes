const express = require('express');
const HistoricoController = require('../controller/historico');


class HistoricoRouter {
    /**
     * @param {object} conn - Conexão com o MySQL
     */
    constructor(conn) {
        this.router = express.Router();
        this.controller = new HistoricoController(conn);

        this.registerRoutes();
    }

    /**
     * Registra todas as rotas relacionadas a Remédios.
     */
    registerRoutes() {
        this.router.get('/buscarPorRemedio/:idRemedio', this.buscarPorId.bind(this));
        this.router.get('/buscarPorUsuario/:idUsuario', this.buscarPorUsuario.bind(this));
        this.router.get('/buscarProximosRemediosPorUsuario/:idUsuario', this.buscarProximosRemediosPorUsuario.bind(this));
        this.router.get('/todayMeds/:idUsuario', this.buscarHistoricoHoje.bind(this));
        this.router.get('/buscarHistoricoPorUsuario/:idUsuario', this.buscarHistoricoPorUsuario.bind(this));
        this.router.post('/inserir', this.inserir.bind(this));
        //this.router.put('/atualizar', this.atualizar.bind(this));
        this.router.delete('/deletar', this.deletar.bind(this));
    }

    /** ================== HANDLERS ================== **/
    /**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
    async buscarPorId(req, res) {
        console.log(req.params)
        const response = await this.controller.buscar(req.params);
        return res.json(response);
    }
    /**
* @param {import("express").Request} req
* @param {import("express").Response} res
*/
    async buscarPorUsuario(req, res) {
        const response = await this.controller.historicoCompletoPorUsuario(req.params);
        return res.json(response);
    }

    /**
* @param {import("express").Request} req
* @param {import("express").Response} res
*/
    async buscarProximosRemediosPorUsuario(req, res) {
        const response = await this.controller.buscarHistoricoUsuarioDiaCorrenteFaltante(req.params);
        return res.json(response);
    }

/**
* @param {import("express").Request} req
* @param {import("express").Response} res
*/
    async buscarHistoricoHoje(req, res) {
        const response = await this.controller.historicoDiaCorrentePorUsuario(req.params);
        return res.json(response);
    }

    /**
* @param {import("express").Request} req
* @param {import("express").Response} res
*/
    async buscarHistoricoPorUsuario(req, res) {
        const response = await this.controller.historicoCompletoPorUsuario(req.params);
        return res.json(response);
    }

    async inserir(req, res) {
        const response = await this.controller.inserir(req.body);
        return res.json(response);
    }

/*     async atualizar(req, res) {
        const response = await this.controller.atualizarRemedio(req.body);
        return res.json(response);
    }
 */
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

module.exports = HistoricoRouter;
