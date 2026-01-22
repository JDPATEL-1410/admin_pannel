const Admin = require('../models/Admin');
const bcrypt = require('bcrypt');
const fs = require('fs');
const path = require('path');

// Show profile page
exports.showProfile = async (req, res) => {
    try {
        const admin = await Admin.findById(req.session.adminId).select('-password');

        if (!admin) {
            req.flash('error', 'Admin not found');
            return res.redirect('/dashboard');
        }

        res.render('profile/index', {
            title: 'My Profile',
            admin,
            success: req.flash('success'),
            error: req.flash('error'),
        });
    } catch (error) {
        console.error('Profile error:', error);
        req.flash('error', 'Error loading profile');
        res.redirect('/dashboard');
    }
};

// Update profile
exports.updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;
        const admin = await Admin.findById(req.session.adminId);

        if (!admin) {
            req.flash('error', 'Admin not found');
            return res.redirect('/dashboard');
        }

        // Validate input
        if (!name || !email) {
            req.flash('error', 'Name and email are required');
            return res.redirect('/profile');
        }

        // Check if email is already taken by another admin
        if (email !== admin.email) {
            const existingAdmin = await Admin.findOne({ email });
            if (existingAdmin) {
                req.flash('error', 'Email is already in use');
                return res.redirect('/profile');
            }
        }

        // Handle profile image upload
        if (req.file) {
            // Delete old image if exists
            if (admin.profileImage) {
                const oldImagePath = path.join(__dirname, '..', 'public', admin.profileImage);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
            admin.profileImage = '/uploads/profiles/' + req.file.filename;
        }

        // Update admin
        admin.name = name;
        admin.email = email;
        await admin.save();

        // Update session
        req.session.adminName = name;
        req.session.adminEmail = email;

        req.flash('success', 'Profile updated successfully');
        res.redirect('/profile');
    } catch (error) {
        console.error('Update profile error:', error);
        req.flash('error', 'Error updating profile');
        res.redirect('/profile');
    }
};

// Show change password page
exports.showChangePassword = (req, res) => {
    res.render('profile/change-password', {
        title: 'Change Password',
        success: req.flash('success'),
        error: req.flash('error'),
    });
};

// Change password
exports.changePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword, confirmPassword } = req.body;
        const admin = await Admin.findById(req.session.adminId);

        if (!admin) {
            req.flash('error', 'Admin not found');
            return res.redirect('/dashboard');
        }

        // Validate input
        if (!oldPassword || !newPassword || !confirmPassword) {
            req.flash('error', 'All fields are required');
            return res.redirect('/profile/change-password');
        }

        // Verify old password
        const isMatch = await admin.comparePassword(oldPassword);
        if (!isMatch) {
            req.flash('error', 'Current password is incorrect');
            return res.redirect('/profile/change-password');
        }

        // Validate new password
        if (newPassword.length < 6) {
            req.flash('error', 'New password must be at least 6 characters long');
            return res.redirect('/profile/change-password');
        }

        if (newPassword !== confirmPassword) {
            req.flash('error', 'New passwords do not match');
            return res.redirect('/profile/change-password');
        }

        // Check if new password is same as old password
        if (oldPassword === newPassword) {
            req.flash('error', 'New password must be different from current password');
            return res.redirect('/profile/change-password');
        }

        // Update password
        admin.password = newPassword;
        await admin.save();

        req.flash('success', 'Password changed successfully');
        res.redirect('/profile');
    } catch (error) {
        console.error('Change password error:', error);
        req.flash('error', 'Error changing password');
        res.redirect('/profile/change-password');
    }
};
