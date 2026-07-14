const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { registerRules, loginRules, handleValidationErrors } = require('../middleware/validate');

// POST /api/auth/register
router.post('/register', registerRules, handleValidationErrors, register);

// POST /api/auth/login
router.post('/login', loginRules, handleValidationErrors, login);

// GET /api/auth/me (protected)
router.get('/me', authenticate, getMe);

module.exports = router;
