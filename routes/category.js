const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { isAuthenticated } = require('../middleware/auth');

// List categories
router.get('/', isAuthenticated, categoryController.listCategories);

// Create category
router.get('/create', isAuthenticated, categoryController.showCreateForm);
router.post('/create', isAuthenticated, categoryController.createCategory);

// Edit category
router.get('/edit/:id', isAuthenticated, categoryController.showEditForm);
router.post('/edit/:id', isAuthenticated, categoryController.updateCategory);

// Delete category
router.post('/delete/:id', isAuthenticated, categoryController.deleteCategory);

module.exports = router;
