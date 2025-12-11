// historicoModel.js
const montarQueryUpdate = require("../helpers/dbHelper");
/**
 * Classe responsável por todas as operações relacionadas à tabela "remedios".
 *
 * Esta classe representa a **camada de acesso a dados (DAO / Repository)**,
 * encapsulando toda interação com o banco e fornecendo métodos legíveis,
 * consistentes e centrados nas regras do domínio.
 */
class historicoModel {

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

    async criar(data) {
        try {
            const db = await this.connection;
            const query = `
            INSERT INTO historico_uso (remedio_id, quantidade_usada, id_historico)
            VALUES (:remedio_id, :quantidade_usada, :id_historico);
        `;
            const [result] = await db.execute(query, data);
            return result;
        } catch (e) {
            console.log(e);
            return false;
        }
    }

    async buscarHistoricoPorRemedio(remedio_id) {
        try {
            const db = await this.connection;
            const query = `
            SELECT *
            FROM historico_uso
            WHERE remedio_id = :remedio_id
            ORDER BY created_at DESC;
        `;
            const [results] = await db.execute(query, { remedio_id });
            return results;
        } catch (e) {
            console.log(e);
            return false;
        }
    }

    async buscarHistoricoCompletoUsuario(usuario_id) {
        try {
            const db = await this.connection;
            const query = `SELECT * FROM historico_uso
                            INNER JOIN remedios
                            on remedios.id = historico_uso.remedio_id
                            and remedios.usuario_id = :usuario_id
                            INNER JOIN usuarios 
                            on usuarios.id = remedios.usuario_id
                            ;`
            const [results] = await db.execute(query, {usuario_id});
            return results;
        } catch (e) {
            console.log(e);
            return false;
        }
    }

    async buscarHistoricoUsuarioDiaCorrente(usuario_id) {
        try {
            const db = await this.connection;
            const query = `SELECT remedios.id as id_remedio, COUNT(*) AS total_tomados, JSON_LENGTH(remedios.horarios) AS total_a_tomar   
                            FROM historico_uso
                            INNER JOIN remedios
                            on remedios.id = historico_uso.remedio_id
                            and remedios.usuario_id = :usuario_id -- id do usuario
                            INNER JOIN usuarios 
                            on usuarios.id = remedios.usuario_id
                            WHERE DATE(historico_uso.created_at) =  CURDATE()
                            group by remedios.id
                            ;`
            const [results] = await db.execute(query, {usuario_id});
            return results;
        } catch (e) {
            console.log(e);
            return false;
        }
    }
    async diaCorrentePorUsuario(usuario_id) {
        try {
            const db = await this.connection;
            const query = `SELECT
                            r.id as id, 
                            r.nome as name, 
                            r.quantidade_por_dose as dosage,
                            r.unidade as unit,
                            r.id AS remedio_id,
                            jt.horario_id,
                            CONCAT (jt.horario_id, r.id) as scheduleId,
                            jt.horario_time as scheduleTime,
                            h.created_at as takenAt,
                            CASE 
                                WHEN h.id_historico IS NOT NULL THEN TRUE 
                                ELSE FALSE 
                            END AS taken
                        FROM remedios r
                        CROSS JOIN JSON_TABLE(
                            r.horarios,
                            '$[*]' COLUMNS (
                                horario_id INT PATH '$.id',
                                horario_time VARCHAR(10) PATH '$.time'
                            )
                        ) jt
                        LEFT JOIN historico_uso h
                            ON h.id_historico = jt.horario_id
                            AND DATE(h.created_at) = CURDATE()
                        WHERE r.data_termino >= CURDATE() OR r.data_termino IS NULL
                        AND r.usuario_id = :idUsuario;`
            const [results] = await db.execute(query, usuario_id);
            return results;
        } catch (e) {
            console.log(e);
            return false;
        }
    }
    async completoPorUsuario(usuario_id) {
        try {
            const db = await this.connection;
            const query = `SELECT
            r.nome as name,
            CONCAT (jt.horario_id, r.id, h.id) as id,
            r.id as medicationId,
            r.nome medicationName,
            CASE 
                                WHEN h.created_at IS NOT NULL THEN h.created_at 
                                ELSE 'Nao tomado' 
                            END AS takenAt,
            jt.horario_time as scheduledTime
                            
                        FROM remedios r
                        CROSS JOIN JSON_TABLE(
                            r.horarios,
                            '$[*]' COLUMNS (
                                horario_id INT PATH '$.id',
                                horario_time VARCHAR(10) PATH '$.time'
                            )
                        ) jt
                        LEFT JOIN historico_uso h
                            ON h.id_historico = jt.horario_id
                        WHERE r.usuario_id = :idUsuario;`
            const [results] = await db.execute(query, usuario_id);
            return results;
        } catch (e) {
            console.log(e);
            return false;
        }
    }
    async buscarProximosRemediosUsuarioDiaCorrente(usuario_id) {
        try {
            const db = await this.connection;
            const query = `SELECT
                                r.id AS id_remedio,
                                COALESCE(COUNT(h.id), 0) AS total_tomados,
                                JSON_LENGTH(r.horarios) AS total_a_tomar,
                                r.horarios proximos_remedios_hoje
                            FROM remedios r
                            LEFT JOIN historico_uso h
                                ON h.remedio_id = r.id
                                AND DATE(h.created_at) = CURDATE()   -- só histórico de hoje
                            WHERE
                                r.usuario_id = :usuario_id   -- usuário
                            GROUP BY
                                r.id
                            HAVING
                                total_tomados < total_a_tomar;`
            const [results] = await db.execute(query, {usuario_id});
            return results;
        } catch (e) {
            console.log(e);
            return false;
        }
    }
}

module.exports = historicoModel