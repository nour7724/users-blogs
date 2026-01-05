const DataBase = require('../../database/connection.js');

const signup = (req, res) => {
    let {id, name,email, password } = req.body;
DataBase.query(`INSERT INTO users (name, email, password) VALUES ('${id},${name}','${email}','${password}')`, (err, result) => {
    if (err) {
       console.log (err);
       return
    }if(result.affectedRows > 0){ 
      res.json({message: 'User registered successfully'});
    }else{
      res.json({message: 'User registration failed'});
    }
})  

}

const login =  (req, res) => {
let { email, password } = req.body;
DataBase.query(`SELECT * FROM users WHERE email='${email}' AND password='${password}'`, (err, result) => {
    if (err) {
       console.log (err);
       return
    }else{
     if(result.length > 0){
      res.json({message: 'Welcome *_*!'});
     }else{
      res.json({message: 'Wrong email or password'});
     }
    }
  });
}   

const getProfile = (req, res) => {
  let {id} = req.params;
  DataBase.query(`SELECT * FROM users WHERE id=${id}`, (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    if (result.length > 0) {
      res.json({ message: 'here is the Profile :) ', result });
    } else {
      res.json({ message: 'User not found' });
    }
  });
};

module.exports = { signup, login, getProfile };