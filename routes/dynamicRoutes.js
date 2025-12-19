const express = require('express');
const router = express.Router();
const dynamicController = require('../controllers/dynamicController');

router.get('/time', dynamicController.getTime);
router.post('/echo', dynamicController.echoData);

module.exports = router;
