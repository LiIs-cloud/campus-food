const express = require('express');
const router = express.Router();
const addressController = require('../controllers/address');
const auth = require('../middleware/auth');

router.get('/', auth, addressController.getList);
router.get('/:id', auth, addressController.getDetail);
router.post('/', auth, addressController.create);
router.put('/:id', auth, addressController.update);
router.delete('/:id', auth, addressController.delete);
router.put('/default/:id', auth, addressController.setDefault);

module.exports = router;
