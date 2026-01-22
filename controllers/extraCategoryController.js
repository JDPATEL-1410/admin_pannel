const ExtraCategory = require('../models/ExtraCategory');
const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');

// List all extra categories
exports.listExtraCategories = async (req, res) => {
    try {
        const extraCategories = await ExtraCategory.find()
            .populate('categoryId', 'name')
            .populate('subcategoryId', 'name')
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 });

        res.render('extra-category/list', {
            title: 'Extra Categories',
            extraCategories,
            success: req.flash('success'),
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('List extra categories error:', error);
        req.flash('error', 'Error loading extra categories');
        res.redirect('/dashboard');
    }
};

// Show create extra category form
exports.showCreateForm = async (req, res) => {
    try {
        const categories = await Category.find({ status: 'Active' }).sort({ name: 1 });

        res.render('extra-category/create', {
            title: 'Create Extra Category',
            categories,
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('Show create form error:', error);
        req.flash('error', 'Error loading form');
        res.redirect('/extra-category');
    }
};

// Get subcategories by category (AJAX endpoint)
exports.getSubcategoriesByCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const subcategories = await Subcategory.find({
            categoryId,
            status: 'Active'
        }).sort({ name: 1 });

        res.json({ success: true, subcategories });
    } catch (error) {
        console.error('Get subcategories error:', error);
        res.json({ success: false, message: 'Error loading subcategories' });
    }
};

// Create extra category
exports.createExtraCategory = async (req, res) => {
    try {
        const { name, description, categoryId, subcategoryId, status } = req.body;

        // Validate input
        if (!name || !categoryId || !subcategoryId) {
            req.flash('error', 'All fields are required');
            return res.redirect('/extra-category/create');
        }

        // Check if category exists
        const category = await Category.findById(categoryId);
        if (!category) {
            req.flash('error', 'Selected category does not exist');
            return res.redirect('/extra-category/create');
        }

        // Check if subcategory exists and belongs to the category
        const subcategory = await Subcategory.findOne({
            _id: subcategoryId,
            categoryId
        });
        if (!subcategory) {
            req.flash('error', 'Selected subcategory does not exist or does not belong to the category');
            return res.redirect('/extra-category/create');
        }

        // Check if extra category already exists
        const existingExtraCategory = await ExtraCategory.findOne({
            name,
            subcategoryId
        });
        if (existingExtraCategory) {
            req.flash('error', 'Extra category with this name already exists in the selected subcategory');
            return res.redirect('/extra-category/create');
        }

        // Create extra category
        const extraCategory = new ExtraCategory({
            name,
            description,
            categoryId,
            subcategoryId,
            status: status || 'Active',
            createdBy: req.session.adminId,
        });

        await extraCategory.save();

        req.flash('success', 'Extra category created successfully');
        res.redirect('/extra-category');
    } catch (error) {
        console.error('Create extra category error:', error);
        req.flash('error', 'Error creating extra category');
        res.redirect('/extra-category/create');
    }
};

// Show edit extra category form
exports.showEditForm = async (req, res) => {
    try {
        const extraCategory = await ExtraCategory.findById(req.params.id)
            .populate('categoryId')
            .populate('subcategoryId');

        const categories = await Category.find({ status: 'Active' }).sort({ name: 1 });

        let subcategories = [];
        if (extraCategory && extraCategory.categoryId) {
            subcategories = await Subcategory.find({
                categoryId: extraCategory.categoryId._id,
                status: 'Active'
            }).sort({ name: 1 });
        }

        if (!extraCategory) {
            req.flash('error', 'Extra category not found');
            return res.redirect('/extra-category');
        }

        res.render('extra-category/edit', {
            title: 'Edit Extra Category',
            extraCategory,
            categories,
            subcategories,
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('Show edit form error:', error);
        req.flash('error', 'Error loading extra category');
        res.redirect('/extra-category');
    }
};

// Update extra category
exports.updateExtraCategory = async (req, res) => {
    try {
        const { name, description, categoryId, subcategoryId, status } = req.body;
        const extraCategory = await ExtraCategory.findById(req.params.id);

        if (!extraCategory) {
            req.flash('error', 'Extra category not found');
            return res.redirect('/extra-category');
        }

        // Validate input
        if (!name || !categoryId || !subcategoryId) {
            req.flash('error', 'All fields are required');
            return res.redirect(`/extra-category/edit/${req.params.id}`);
        }

        // Check if category exists
        const category = await Category.findById(categoryId);
        if (!category) {
            req.flash('error', 'Selected category does not exist');
            return res.redirect(`/extra-category/edit/${req.params.id}`);
        }

        // Check if subcategory exists and belongs to the category
        const subcategory = await Subcategory.findOne({
            _id: subcategoryId,
            categoryId
        });
        if (!subcategory) {
            req.flash('error', 'Selected subcategory does not exist or does not belong to the category');
            return res.redirect(`/extra-category/edit/${req.params.id}`);
        }

        // Check if name is already taken
        if (name !== extraCategory.name || subcategoryId !== extraCategory.subcategoryId.toString()) {
            const existingExtraCategory = await ExtraCategory.findOne({
                name,
                subcategoryId
            });
            if (existingExtraCategory && existingExtraCategory._id.toString() !== req.params.id) {
                req.flash('error', 'Extra category with this name already exists in the selected subcategory');
                return res.redirect(`/extra-category/edit/${req.params.id}`);
            }
        }

        // Update extra category
        extraCategory.name = name;
        extraCategory.description = description;
        extraCategory.categoryId = categoryId;
        extraCategory.subcategoryId = subcategoryId;
        extraCategory.status = status;
        await extraCategory.save();

        req.flash('success', 'Extra category updated successfully');
        res.redirect('/extra-category');
    } catch (error) {
        console.error('Update extra category error:', error);
        req.flash('error', 'Error updating extra category');
        res.redirect('/extra-category');
    }
};

// Delete extra category
exports.deleteExtraCategory = async (req, res) => {
    try {
        const extraCategory = await ExtraCategory.findById(req.params.id);

        if (!extraCategory) {
            req.flash('error', 'Extra category not found');
            return res.redirect('/extra-category');
        }

        await ExtraCategory.findByIdAndDelete(req.params.id);

        req.flash('success', 'Extra category deleted successfully');
        res.redirect('/extra-category');
    } catch (error) {
        console.error('Delete extra category error:', error);
        req.flash('error', 'Error deleting extra category');
        res.redirect('/extra-category');
    }
};
