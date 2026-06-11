const express = require('express');
const router = express.Router();
const dishController = require('../controllers/dish');

router.get('/categories/:merchantId', dishController.getCategories);
router.get('/list/:merchantId', dishController.getDishes);
router.get('/detail/:id', dishController.getDetail);

module.exports = router;
