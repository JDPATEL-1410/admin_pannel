const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { isGuest } = require('../middleware/auth');

// Login routes
router.get('/login', isGuest, authController.showLogin);
router.post('/login', isGuest, authController.login);

// Forgot password routes
router.get('/forgot-password', isGuest, authController.showForgotPassword);
router.post('/forgot-password', isGuest, authController.sendOTP);

// Verify OTP routes
router.get('/verify-otp', isGuest, authController.showVerifyOTP);
router.post('/verify-otp', isGuest, authController.verifyOTP);

// Reset password routes
router.get('/reset-password', isGuest, authController.showResetPassword);
router.post('/reset-password', isGuest, authController.resetPassword);

// Logout
router.get('/logout', authController.logout);

module.exports = router;
