const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order');
const auth = require('../middleware/auth');

router.post('/', auth, orderController.create);
router.get('/', auth, orderController.getList);
router.get('/:id', auth, orderController.getDetail);
router.put('/cancel/:id', auth, orderController.cancel);
router.put('/pay/:id', auth, orderController.pay);

module.exports = router;
