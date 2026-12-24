const express = require('express');
const { requireUser } = require('../middleware/requireUser');
const {signup,login,getMe} = require('../controllers/authController')
const router = express.Router();

    router.post('/signup',signup);
    router.post('/login',login);
    router.get('/me',requireUser,getMe);

module.exports= router;