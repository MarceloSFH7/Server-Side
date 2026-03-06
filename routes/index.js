var express = require('express');
var router = express.Router();

// GET para apresentar a home page.
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Bem vindo!' });
  console.log("App inicializado e respondendo")
});

// requisição GET para apresentar o form do cadastro.
router.get('/register', function(req, res, next){
  res.render('register', {title: 'Criar conta'});
});


const userController = require('../modules/user/userController');
router.post('/register', userController.register );

module.exports = router;
