const mysql = require('mysql2');
const DataBase = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'c45'
});
DataBase.connect((err) => {
 if (err) {
  console.log('Database connection failed:', err);
  return;
 } else {
  console.log('Database connected');
 }  
});    
module.exports = DataBase;