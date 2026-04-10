const express = require('express');
const { login, requestReset, resetPassword, getMe } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/login', login);
router.post('/request-reset', requestReset);
router.post('/reset-password', resetPassword);
router.get('/me', protect, getMe);

module.exports = router;
