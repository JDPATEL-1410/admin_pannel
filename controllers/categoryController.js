const Category = require('../models/Category');

// List all categories
exports.listCategories = async (req, res) => {
    try {
        const categories = await Category.find()
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 });

        res.render('category/list', {
            title: 'Categories',
            categories,
            success: req.flash('success'),
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('List categories error:', error);
        req.flash('error', 'Error loading categories');
        res.redirect('/dashboard');
    }
};

// Show create category form
exports.showCreateForm = (req, res) => {
    res.render('category/create', {
        title: 'Create Category',
        error: req.flash('error'),
    });
};

// Create category
exports.createCategory = async (req, res) => {
    try {
        const { name, description, status } = req.body;

        // Validate input
        if (!name) {
            req.flash('error', 'Category name is required');
            return res.redirect('/category/create');
        }

        // Check if category already exists
        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            req.flash('error', 'Category with this name already exists');
            return res.redirect('/category/create');
        }

        // Create category
        const category = new Category({
            name,
            description,
            status: status || 'Active',
            createdBy: req.session.adminId,
        });

        await category.save();

        req.flash('success', 'Category created successfully');
        res.redirect('/category');
    } catch (error) {
        console.error('Create category error:', error);
        req.flash('error', 'Error creating category');
        res.redirect('/category/create');
    }
};

// Show edit category form
exports.showEditForm = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            req.flash('error', 'Category not found');
            return res.redirect('/category');
        }

        res.render('category/edit', {
            title: 'Edit Category',
            category,
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('Show edit form error:', error);
        req.flash('error', 'Error loading category');
        res.redirect('/category');
    }
};

// Update category
exports.updateCategory = async (req, res) => {
    try {
        const { name, description, status } = req.body;
        const category = await Category.findById(req.params.id);

        if (!category) {
            req.flash('error', 'Category not found');
            return res.redirect('/category');
        }

        // Validate input
        if (!name) {
            req.flash('error', 'Category name is required');
            return res.redirect(`/category/edit/${req.params.id}`);
        }

        // Check if name is already taken by another category
        if (name !== category.name) {
            const existingCategory = await Category.findOne({ name });
            if (existingCategory) {
                req.flash('error', 'Category with this name already exists');
                return res.redirect(`/category/edit/${req.params.id}`);
            }
        }

        // Update category
        category.name = name;
        category.description = description;
        category.status = status;
        await category.save();

        req.flash('success', 'Category updated successfully');
        res.redirect('/category');
    } catch (error) {
        console.error('Update category error:', error);
        req.flash('error', 'Error updating category');
        res.redirect('/category');
    }
};

// Delete category
exports.deleteCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            req.flash('error', 'Category not found');
            return res.redirect('/category');
        }

        await Category.findByIdAndDelete(req.params.id);

        req.flash('success', 'Category deleted successfully');
        res.redirect('/category');
    } catch (error) {
        console.error('Delete category error:', error);
        req.flash('error', 'Error deleting category');
        res.redirect('/category');
    }
};
