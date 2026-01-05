const express = require('express');
const { signup, login, getProfile } = require('../users/users.service.js'); 
const router = express.Router();

router.post('/signUp', signup);

router.post('/logIn', login);

router.get('/profile/:id', getProfile);

module.exports = router;


