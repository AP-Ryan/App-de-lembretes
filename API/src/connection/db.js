// Get the client
const mysql = require('mysql2/promise');
const conn = new mysql.createConnection({
    host: 'localhost',
    namedPlaceholders: true,
    keepAliveInitialDelay: 10000, // 0 by default.
    enableKeepAlive: true, // false by default.
    user: 'root',
    password: 'root',
    database: 'app_lembrete_remedio',

})

module.exports = {conn};