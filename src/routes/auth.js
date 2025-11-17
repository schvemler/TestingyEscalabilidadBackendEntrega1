// src/routes/auth.js

const express = require('express');
const router = express.Router();
const authController = require('../controllers/Auth.controller'); 
const { authenticateToken } = require('../middlewares/auth'); 
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get(
    '/current', 
    authenticateToken, 
    authController.getCurrentUser
);
router.post('/forgot-password', authController.forgotPassword);
router.put('/reset-password', authController.resetPassword);

module.exports = router;
