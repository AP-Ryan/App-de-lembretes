function montarQueryUpdate(tabela, camposUpdate, camposWhere) {
    const setString = Object.keys(camposUpdate).map(key => `${key} = ?`).join(', ');
    const whereString = Object.keys(camposWhere).map(key => `${key} = ?`).join(' AND ');

    const valoresUpdate = Object.values(camposUpdate);
    const valoresWhere = Object.values(camposWhere);

    const query = `UPDATE ${tabela} SET ${setString} WHERE ${whereString};`;
    const valores = [...valoresUpdate, ...valoresWhere];

    return { query, valores };
}


/**
 * Inicia a construção de uma consulta SELECT.
 *
 * @param {string} tableName - Nome da tabela a consultar.
 * @returns {Object} Builder com métodos encadeáveis (where, run).
 */
function select(tableName) {

    // Validação básica
    if (!tableName || typeof tableName !== "string") {
        throw new Error("O nome da tabela deve ser uma string válida.");
    }

    /**
     * Variáveis internas do builder
     */
    let whereClause = "";
    let parameterValues = [];

    return {
        /**
         * Aplica filtros ao SELECT, utilizando o helper buildWhereClause().
         *
         * @param {Object} filters - Objeto com pares campo/valor para filtrar.
         * @returns {Object} Retorna novamente o próprio builder (encadeamento).
         */
        where(filters) {
            const whereResult = buildWhereClause(filters);

            whereClause = whereResult.whereClause;
            parameterValues = whereResult.parameterValues;

            return this; // permite select(...).where(...).run(...)
        },

        /**
         * Executa a consulta SELECT no banco.
         *
         * @param {Object} db - Conexão MySQL (mysql2/promise).
         * @returns {Promise<Array>} Resultados da consulta.
         */
        async run(db) {
            const query = `SELECT * FROM ${tableName} ${whereClause}`;
            const [rows] = await db.execute(query, parameterValues);

            return rows;
        }
    };
}

module.exports = montarQueryUpdate
/* // Exemplo de uso:
const tabela = 'usuarios';
const camposUpdate = { nome: 'João', idade: 30 };
const camposWhere = { id: 1 };

const { query, valores } = montarQueryUpdate(tabela, camposUpdate, camposWhere);
console.log(query);
console.log(valores); */