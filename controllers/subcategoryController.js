const Subcategory = require('../models/Subcategory');
const Category = require('../models/Category');

// List all subcategories
exports.listSubcategories = async (req, res) => {
    try {
        const subcategories = await Subcategory.find()
            .populate('categoryId', 'name')
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 });

        res.render('subcategory/list', {
            title: 'Subcategories',
            subcategories,
            success: req.flash('success'),
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('List subcategories error:', error);
        req.flash('error', 'Error loading subcategories');
        res.redirect('/dashboard');
    }
};

// Show create subcategory form
exports.showCreateForm = async (req, res) => {
    try {
        const categories = await Category.find({ status: 'Active' }).sort({ name: 1 });

        res.render('subcategory/create', {
            title: 'Create Subcategory',
            categories,
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('Show create form error:', error);
        req.flash('error', 'Error loading form');
        res.redirect('/subcategory');
    }
};

// Create subcategory
exports.createSubcategory = async (req, res) => {
    try {
        const { name, description, categoryId, status } = req.body;

        // Validate input
        if (!name || !categoryId) {
            req.flash('error', 'Subcategory name and category are required');
            return res.redirect('/subcategory/create');
        }

        // Check if category exists
        const category = await Category.findById(categoryId);
        if (!category) {
            req.flash('error', 'Selected category does not exist');
            return res.redirect('/subcategory/create');
        }

        // Check if subcategory already exists in this category
        const existingSubcategory = await Subcategory.findOne({ name, categoryId });
        if (existingSubcategory) {
            req.flash('error', 'Subcategory with this name already exists in the selected category');
            return res.redirect('/subcategory/create');
        }

        // Create subcategory
        const subcategory = new Subcategory({
            name,
            description,
            categoryId,
            status: status || 'Active',
            createdBy: req.session.adminId,
        });

        await subcategory.save();

        req.flash('success', 'Subcategory created successfully');
        res.redirect('/subcategory');
    } catch (error) {
        console.error('Create subcategory error:', error);
        req.flash('error', 'Error creating subcategory');
        res.redirect('/subcategory/create');
    }
};

// Show edit subcategory form
exports.showEditForm = async (req, res) => {
    try {
        const subcategory = await Subcategory.findById(req.params.id);
        const categories = await Category.find({ status: 'Active' }).sort({ name: 1 });

        if (!subcategory) {
            req.flash('error', 'Subcategory not found');
            return res.redirect('/subcategory');
        }

        res.render('subcategory/edit', {
            title: 'Edit Subcategory',
            subcategory,
            categories,
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('Show edit form error:', error);
        req.flash('error', 'Error loading subcategory');
        res.redirect('/subcategory');
    }
};

// Update subcategory
exports.updateSubcategory = async (req, res) => {
    try {
        const { name, description, categoryId, status } = req.body;
        const subcategory = await Subcategory.findById(req.params.id);

        if (!subcategory) {
            req.flash('error', 'Subcategory not found');
            return res.redirect('/subcategory');
        }

        // Validate input
        if (!name || !categoryId) {
            req.flash('error', 'Subcategory name and category are required');
            return res.redirect(`/subcategory/edit/${req.params.id}`);
        }

        // Check if category exists
        const category = await Category.findById(categoryId);
        if (!category) {
            req.flash('error', 'Selected category does not exist');
            return res.redirect(`/subcategory/edit/${req.params.id}`);
        }

        // Check if name is already taken in the category
        if (name !== subcategory.name || categoryId !== subcategory.categoryId.toString()) {
            const existingSubcategory = await Subcategory.findOne({ name, categoryId });
            if (existingSubcategory && existingSubcategory._id.toString() !== req.params.id) {
                req.flash('error', 'Subcategory with this name already exists in the selected category');
                return res.redirect(`/subcategory/edit/${req.params.id}`);
            }
        }

        // Update subcategory
        subcategory.name = name;
        subcategory.description = description;
        subcategory.categoryId = categoryId;
        subcategory.status = status;
        await subcategory.save();

        req.flash('success', 'Subcategory updated successfully');
        res.redirect('/subcategory');
    } catch (error) {
        console.error('Update subcategory error:', error);
        req.flash('error', 'Error updating subcategory');
        res.redirect('/subcategory');
    }
};

// Delete subcategory
exports.deleteSubcategory = async (req, res) => {
    try {
        const subcategory = await Subcategory.findById(req.params.id);

        if (!subcategory) {
            req.flash('error', 'Subcategory not found');
            return res.redirect('/subcategory');
        }

        await Subcategory.findByIdAndDelete(req.params.id);

        req.flash('success', 'Subcategory deleted successfully');
        res.redirect('/subcategory');
    } catch (error) {
        console.error('Delete subcategory error:', error);
        req.flash('error', 'Error deleting subcategory');
        res.redirect('/subcategory');
    }
};
