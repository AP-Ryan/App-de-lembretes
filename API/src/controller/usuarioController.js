const { hasRequiredKeys } = require("../helpers/jsonHelper.js");
const { insertUsuario, getUsuarioPorEmail } = require("../model/UsuarioModel.js");
const bcrypt = require('bcrypt');
const saltRounds = 10;

async function login(reqData) {
    const userData = await getUsuarioPorEmail(reqData);
    if (userData[0] === undefined) {
        return false;
    }
    if (!bcrypt.compareSync(reqData.pass, userData[0].senha)) {

        return false;
    }

    return userData[0].id;
}
async function singIn(reqData) {

    try {

        const hash = await bcrypt.hash(reqData.senha, saltRounds);
        /*         bcrypt.hash(reqData.senha, saltRounds, function (err, hash) {
        
                });
         */
        const newUserData = {
            nome: reqData.nome,
            email: reqData.email,
            senha: hash,
            data_nascimento: reqData.data_nascimento,
            telefone: reqData.telefone
        }
        const isUserCreated = await insertUsuario(newUserData);
        if (!isUserCreated) {
            return false

        }
        return true
    } catch (e) {
        console.log('an error was throwed here', e)
        return false
    }
}
module.exports = {
    singIn,
    login
}
// const reqData = {
//     CNPJ: '2354',
//     email: "aaa@gmail.com",
//     nome: "pedro alvares cabral", 
//     endereco: "brasil colonia",
//     pass: "aviao"
// }
// login(reqData);
