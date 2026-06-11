const express = require('express');
const router = express.Router();
const merchantController = require('../controllers/merchant');

router.get('/', merchantController.getList);
router.get('/:id', merchantController.getDetail);

module.exports = router;
