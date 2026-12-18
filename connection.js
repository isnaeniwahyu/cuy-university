const mysql = require('mysql8');

// set connect ke database
const db = mysql.createConnection({
  host: "localhost", 
  user: "root", 
  password: "", 
  database: "cuy_university"
})

module.exports = db;