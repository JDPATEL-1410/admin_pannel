const express = require('express');
const router = express.Router();
const subcategoryController = require('../controllers/subcategoryController');
const { isAuthenticated } = require('../middleware/auth');

// List subcategories
router.get('/', isAuthenticated, subcategoryController.listSubcategories);

// Create subcategory
router.get('/create', isAuthenticated, subcategoryController.showCreateForm);
router.post('/create', isAuthenticated, subcategoryController.createSubcategory);

// Edit subcategory
router.get('/edit/:id', isAuthenticated, subcategoryController.showEditForm);
router.post('/edit/:id', isAuthenticated, subcategoryController.updateSubcategory);

// Delete subcategory
router.post('/delete/:id', isAuthenticated, subcategoryController.deleteSubcategory);

module.exports = router;
