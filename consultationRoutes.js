const express = require('express');
const router = express.Router();
const { streamConsultation } = require('./consultationController');
const authMiddleware = require('./auth.js');

router.post('/ask', authMiddleware, streamConsultation);

module.exports = router;