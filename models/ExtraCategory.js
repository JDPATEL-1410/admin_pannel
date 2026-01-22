const mongoose = require('mongoose');

const extraCategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Extra category name is required'],
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Category is required'],
    },
    subcategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subcategory',
        required: [true, 'Subcategory is required'],
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: 'Active',
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin',
    },
}, {
    timestamps: true,
});

// Compound index for unique extra category within subcategory
extraCategorySchema.index({ name: 1, subcategoryId: 1 }, { unique: true });

module.exports = mongoose.model('ExtraCategory', extraCategorySchema);
