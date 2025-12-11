// controllers/RemedioController.js
const historicoModel = require("../model/HistoricoUsoModel");
const remedioModel = require("../model/Remedios");
const { hasRequiredKeys } = require("../helpers/jsonHelper");

class RemedioController {

    /**
     * @param {object} conn - Conexão do banco de dados
     */
    constructor(conn) {
        this.Historico = new historicoModel(conn);
        this.Remedio   = new remedioModel(conn)
    }

    /**
     * Buscar um único remédio pelo ID
     */
    async buscar({ idRemedio }) {
        if (!hasRequiredKeys({ idRemedio }, ["idRemedio"])) {
            return { err: "check json structure" };
        }

        try {
            const remedio = await this.Historico.buscarHistoricoPorRemedio(idRemedio);
            return { response: remedio };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }

    /**
     * Buscar todos os remédios de um usuário para o dia atual
     */
    async historicoDiaCorrentePorUsuario(idUsuario ) {
        if (!hasRequiredKeys(idUsuario , ["idUsuario"])) {
            return { err: "check json structure" };
        }
        try {
            const lista = await this.Historico.diaCorrentePorUsuario(idUsuario);
            return { response: lista };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }

    /**
     * Buscar todos os remédios de um usuário para o dia atual
     */
    async historicoCompletoPorUsuario(idUsuario ) {
        if (!hasRequiredKeys(idUsuario , ["idUsuario"])) {
            return { err: "check json structure" };
        }
        try {
            const lista = await this.Historico.completoPorUsuario(idUsuario);
            return { response: lista };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }

    /**
     * Inserir um novo remédio
     */
    async inserir(data) {
        console.log(data)
        const required = [
            "remedio_id", "id_historico"
        ];

        if (!hasRequiredKeys(data, required)) {
            return { err: "check json structure" };
        }

        try {
            const inserted = await this.Historico.criar(data);
            if (!inserted) return { err: "failed to insert" };

            return { response: "Success", data: inserted };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }

    /**
     * Atualizar um remédio existente
     */
/*     async atualizarRemedio(data) {
        if (!hasRequiredKeys(data, ["id"])) {
            return { err: "check json structure" };
        }

        const { id, ...camposParaAtualizar } = data;


        try {
            const updated = await this.Historico.atualizar(camposParaAtualizar, {id: id});
            if (!updated) return { err: "failed to update" };

            return { response: "Success", data: updated };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    } */

    /**
     * Remover um remédio
     */
    async deletar({ id }) {
        if (!hasRequiredKeys({ id }, ["id"])) {
            return { err: "check json structure" };
        }

        try {
            const deleted = await this.Historico.deletar(id);
            if (!deleted) return { err: "failed to delete" };

            return { response: "Success" };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }
}

/* (async () => {
    const HistoricoBuscados = await controller.inserirRemedio({
        "usuario_id": 7,
        "nome": "pedro",
        "descricao": "pedro",
        "laboratorio": "pedro",
        "estoque": 45,
        "unidade": 12,
        "quantidade_por_dose": 12,
        "horarios": ["10:00"]
    })
    console.log(HistoricoBuscados)
})() */

module.exports = RemedioController;
