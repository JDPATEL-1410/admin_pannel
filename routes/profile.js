const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { isAuthenticated } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Profile routes
router.get('/', isAuthenticated, profileController.showProfile);
router.post('/update', isAuthenticated, upload.single('profileImage'), profileController.updateProfile);

// Change password routes
router.get('/change-password', isAuthenticated, profileController.showChangePassword);
router.post('/change-password', isAuthenticated, profileController.changePassword);

module.exports = router;
