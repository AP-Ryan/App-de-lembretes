// RemediosModel.js
const montarQueryUpdate = require("../helpers/dbHelper");
/**
 * Classe responsável por todas as operações relacionadas à tabela "remedios".
 *
 * Esta classe representa a **camada de acesso a dados (DAO / Repository)**,
 * encapsulando toda interação com o banco e fornecendo métodos legíveis,
 * consistentes e centrados nas regras do domínio.
 */
class RemediosModel {
    /**
     * Cria uma nova instância do Model.
     * @param {Promise} connection - Promessa que resolve para a conexão MySQL (mysql2/promise).
     */
    constructor(connection) {
        this.connection = connection;
    }

    /**
     * Obtém a conexão ativa com o banco de dados.
     * Mantemos este método para garantir clareza e um ponto único de acesso.
     * @returns {Promise<import("mysql2/promise").Connection>}
     */
    async db() {
        return await this.connection;
    }

    // ---------------------------------------------------------
    // CRUD — Operações principais do domínio "Remédios"
    // ---------------------------------------------------------

    /**
     * Registra um novo remédio para um usuário.
     *
     * @param {Object} dados - Dados do remédio.
     * @returns {Promise<Object|false>} Resultado da inserção ou false em caso de erro.
     */
    async criar(dados) {
        try {
            const db = await this.db();

            const sql = `
                INSERT INTO remedios (
                    usuario_id, nome, descricao, laboratorio,
                    estoque, unidade, quantidade_por_dose,
                    horarios, data_inicio, data_termino
                )
                VALUES (
                    :usuario_id, :nome, :descricao, :laboratorio,
                    :estoque, :unidade, :quantidade_por_dose,
                    :horarios, :data_inicio, :data_termino
                );
            `;

            const [result] = await db.execute(sql, dados);
            return result;
        } catch (e) {
            console.error("Erro ao criar remédio:", e);
            return false;
        }
    }

    /**
     * Retorna todos os remédios vinculados ao usuário.
     *
     * @param {number} usuarioId - ID do usuário.
     * @returns {Promise<Array|false>}
     */
    async buscarPorUsuario(usuarioId) {
        try {
            const db = await this.db();

            const sql = `SELECT 
                            id,
                            nome as name,
                            quantidade_por_dose as dosage,
                            unidade as unit,
                            1 as frequency,
                            horarios as schedules,
                            data_inicio as startDate,
                            data_termino as endDate

                            FROM remedios WHERE usuario_id = :usuario_id;`;
            const [rows] = await db.execute(sql, { usuario_id: usuarioId });

            return rows;
        } catch (e) {
            console.error("Erro ao buscar remédios por usuário:", e);
            return false;
        }
    }

    /**
     * Retorna todos os remédios vinculados ao usuário.
     *
     * @param {number} usuarioId - ID do usuário.
     * @returns {Promise<Array|false>}
     */
    async buscarPorUsuarioDia(usuarioId) {
        try {
            const db = await this.db();

            const sql = "SELECT * FROM remedios WHERE usuario_id = :usuario_id;";
            const [rows] = await db.execute(sql, { usuario_id: usuarioId });

            return rows;
        } catch (e) {
            console.error("Erro ao buscar remédios por usuário:", e);
            return false;
        }
    }

    /**
     * Busca um remédio pelo ID.
     *
     * @param {number} id - ID do remédio.
     * @returns {Promise<Object|null|false>}
     */
    async buscarPorId(id) {
        try {
            const db = await this.db();

            const sql = "SELECT * FROM remedios WHERE id = :id;";
            const [rows] = await db.execute(sql, { id });

            return rows //rows.length > 0 ? rows[0] : null;
        } catch (e) {
            console.error("Erro ao buscar remédio por ID:", e);
            return false;
        }
    }


    async atualizar(values, where) {
        try {
            const db = await this.db();

            const { query, valores } = montarQueryUpdate("remedios", values, where);

            console.log("Query gerada:", query);
            console.log("Valores:", valores);

            const [result] = await db.execute(query, valores);

            return result;
        } catch (e) {
            console.error("Erro ao atualizar remédio:", e);
            return false;
        }
    }

    /**
     * Remove um remédio do sistema.
     *
     * @param {number} id - ID do remédio.
     * @returns {Promise<Object|false>}
     */
    async remover(id) {
        try {
            const db = await this.db();

            const sql = "DELETE FROM remedios WHERE id = :id;";
            const [result] = await db.execute(sql, { id });

            return result;
        } catch (e) {
            console.error("Erro ao remover remédio:", e);
            return false;
        }
    }
}

module.exports = RemediosModel;
