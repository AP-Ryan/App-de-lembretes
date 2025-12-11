// controllers/RemedioController.js
const { conn } = require("../connection/db");
const RemediosModel = require("../model/Remedios");
const { hasRequiredKeys } = require("../helpers/jsonHelper");

class RemedioController {

    /**
     * @param {object} conn - Conexão do banco de dados
     */
    constructor(conn) {
        this.Remedios = new RemediosModel(conn);
    }

    /**
     * Buscar um único remédio pelo ID
     */
    async buscar({ idRemedio }) {
        if (!hasRequiredKeys({ idRemedio }, ["idRemedio"])) {
            return { err: "check json structure" };
        }

        try {
            const remedio = await this.Remedios.buscarPorId(idRemedio);
            return { response: remedio };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }

    /**
     * Buscar todos os remédios de um usuário
     */
    async buscarPorUsuario({ idUsuario }) {
        if (!hasRequiredKeys({ idUsuario }, ["idUsuario"])) {
            return { err: "check json structure" };
        }

        try {
            const lista = await this.Remedios.buscarPorUsuario(idUsuario);
            return { response: lista };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }

    async buscarPorUsuarioDia({ idUsuario }) {
        if (!hasRequiredKeys({ idUsuario }, ["idUsuario"])) {
            return { err: "check json structure" };
        }

        try {
            const lista = await this.Remedios.buscarPorUsuarioDia(idUsuario);
            return { response: lista };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }

    /**
     * Inserir um novo remédio
     */
    async inserirRemedio(data) {
        const required = [
            "usuario_id", "nome", "descricao", "laboratorio", "estoque",
            "unidade", "quantidade_por_dose", "horarios"
        ];

        if (!hasRequiredKeys(data, required)) {
            return { err: "check json structure" };
        }

        try {
            const inserted = await this.Remedios.criar(data);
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
    async atualizarRemedio(data) {
        if (!hasRequiredKeys(data, ["id"])) {
            return { err: "check json structure" };
        }

        const { id, ...camposParaAtualizar } = data;


        try {
            const updated = await this.Remedios.atualizar(camposParaAtualizar, {id: id});
            if (!updated) return { err: "failed to update" };

            return { response: "Success", data: updated };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }

    /**
     * Remover um remédio
     */
    async deletarRemedio({ id }) {
        if (!hasRequiredKeys({ id }, ["id"])) {
            return { err: "check json structure" };
        }

        try {
            const deleted = await this.Remedios.remover(id);
            if (!deleted) return { err: "failed to delete" };

            return { response: "Success" };
        } catch (e) {
            console.log(e);
            return { err: "failed to connect" };
        }
    }
}

/* (async () => {
    const remediosBuscados = await controller.inserirRemedio({
        "usuario_id": 7,
        "nome": "pedro",
        "descricao": "pedro",
        "laboratorio": "pedro",
        "estoque": 45,
        "unidade": 12,
        "quantidade_por_dose": 12,
        "horarios": ["10:00"]
    })
    console.log(remediosBuscados)
})() */

module.exports = RemedioController;
