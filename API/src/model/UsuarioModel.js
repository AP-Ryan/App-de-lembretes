const { conn } = require("../connection/db");

async function insertUsuario(data) {
    try {
        const db = await conn;
        const query = `
            INSERT INTO usuarios (nome, email, telefone, data_nascimento, senha)
            VALUES (:nome, :email, :telefone, :data_nascimento, :senha)
        `;
        const [result] = await db.execute(query, data);
        return result;
    } catch (e) {
        console.log('error on model', e);
        return false;
    }
}

async function getUsuarios() {
    try {
        const db = await conn;
        const query = "SELECT * FROM usuarios;";
        const [results] = await db.execute(query);
        return results;
    } catch (e) {
        console.log(e);
        return false;
    }
}

async function getUsuarioPorEmail(email) {
    try {
        const db = await conn;
        const query = "SELECT id, nome, email, senha FROM usuarios WHERE email = :email;";
        const [results] = await db.execute(query, { email });
        return results;
    } catch (e) {
        console.log(e);
        return false;
    }
}

module.exports = {
    insertUsuario,
    getUsuarios,
    getUsuarioPorEmail
};
