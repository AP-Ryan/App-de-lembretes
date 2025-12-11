const express = require('express');
const { login, singIn } = require('./src/controller/usuarioController.js');
const { hasRequiredKeys } = require('./src/helpers/jsonHelper.js');
const RemedioRouter  = require('./src/routes/remedios.js')
const HistoricoRouter  = require('./src/routes/historico.js')
const { conn } = require("./src/connection/db");

const app = express();
const morgan = require('morgan');
const cors = require('cors')
const port = 3000;


app.use(express.json());
app.use(cors({ origin: "*" }));
app.use(morgan('combined'));
app.listen(port, () => {
    console.log(`server running on port ${port}`)
})

// Instancias das rotas passando a conexão ja feita
const remedioRouter = new RemedioRouter(conn);
const historicoRouter = new HistoricoRouter(conn);

app.use('/remedios', remedioRouter.getRouter()) 
app.use('/historicos', historicoRouter.getRouter()) 


app.post('/signIn', async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const reqData = req.body;
    console.log(reqData)
    const checkRequest = hasRequiredKeys(reqData, ["nome", "email", "telefone", "data_nascimento", "senha"]);

    if (!checkRequest) {
        res.status(401);
        res.json({err: 'missing fields'});
        return
    }
    const signInAttempt = await singIn(reqData)

    if (!signInAttempt) {
        res.status(500)
        res.json({err: 'server error'})
        return
    }

    res.status(201)
    res.json({ status: "sucess" })
    return

}) 
/* 

//app.use('/servicos', servicos)
app.post('/', (req, res) => { res.send('pito') })
app.post('/', (req, res) => { res.send('pito') })
app.post('/logIn', async (req, res) => { 
    const reqParamns = req.body;
    console.log(reqParamns);
    if(!hasRequiredKeys(reqParamns, ['email', 'pass']))return res.json({'err': "check Json"});
    const loginRet = await login(reqParamns);
    if(!loginRet)return res.json({'status': false})
        console.log(loginRet)
    return res.json({'status': true, userID: loginRet}); 
 }) */