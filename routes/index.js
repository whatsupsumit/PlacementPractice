var express = require('express');
const { route } = require('.');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index');
});

router.get('/failed', function(req, res){
  req.flash('age', 12);
  req.flash('name', 'sumit');
  res.send('age set in flash');
});


router.get('/check', function(req, res){
  console.log(req.flash('age'), req.flash('name'));
  
  res.send('check is set');
});


//use case of flash messages
//you can set flash message in one route and read it in another route

module.exports = router;
