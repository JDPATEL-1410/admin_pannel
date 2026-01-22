const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');
const ExtraCategory = require('../models/ExtraCategory');

// Show dashboard
exports.showDashboard = async (req, res) => {
    try {
        // Get counts
        const categoryCount = await Category.countDocuments();
        const subcategoryCount = await Subcategory.countDocuments();
        const extraCategoryCount = await ExtraCategory.countDocuments();

        // Get recent activities (last 10 items)
        const recentCategories = await Category.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('createdBy', 'name');

        const recentSubcategories = await Subcategory.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('categoryId', 'name')
            .populate('createdBy', 'name');

        res.render('dashboard/index', {
            title: 'Dashboard',
            adminName: req.session.adminName,
            categoryCount,
            subcategoryCount,
            extraCategoryCount,
            recentCategories,
            recentSubcategories,
            success: req.flash('success'),
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        req.flash('error', 'Error loading dashboard');
        res.redirect('/auth/login');
    }
};
