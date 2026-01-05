const express= require ('express'); 
const mysql = require('mysql2');

const DataBase = require('./src/database/connection');
const usersRouter = require ('./src/modules/users/users.controller');
const blogsRouter = require ('./src/modules/blogs/blogs.controller');
const app = express();
app.use(express.json());

app.use('/users', usersRouter); 
app.use('/blogs', blogsRouter); 


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});   

