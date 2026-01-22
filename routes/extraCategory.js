const express = require('express');
const router = express.Router();
const extraCategoryController = require('../controllers/extraCategoryController');
const { isAuthenticated } = require('../middleware/auth');

// List extra categories
router.get('/', isAuthenticated, extraCategoryController.listExtraCategories);

// Create extra category
router.get('/create', isAuthenticated, extraCategoryController.showCreateForm);
router.post('/create', isAuthenticated, extraCategoryController.createExtraCategory);

// Get subcategories by category (AJAX)
router.get('/subcategories/:categoryId', isAuthenticated, extraCategoryController.getSubcategoriesByCategory);

// Edit extra category
router.get('/edit/:id', isAuthenticated, extraCategoryController.showEditForm);
router.post('/edit/:id', isAuthenticated, extraCategoryController.updateExtraCategory);

// Delete extra category
router.post('/delete/:id', isAuthenticated, extraCategoryController.deleteExtraCategory);

module.exports = router;
