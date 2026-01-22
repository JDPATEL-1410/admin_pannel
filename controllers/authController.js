const Admin = require('../models/Admin');
const { sendOTPEmail } = require('../config/email');

// Show login page
exports.showLogin = (req, res) => {
    res.render('auth/login', {
        title: 'Admin Login',
        error: req.flash('error'),
        success: req.flash('success'),
    });
};

// Handle login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            req.flash('error', 'Please provide email and password');
            return res.redirect('/auth/login');
        }

        // Find admin
        const admin = await Admin.findOne({ email });
        if (!admin) {
            req.flash('error', 'Invalid email or password');
            return res.redirect('/auth/login');
        }

        // Check if admin is active
        if (!admin.isActive) {
            req.flash('error', 'Your account has been deactivated');
            return res.redirect('/auth/login');
        }

        // Verify password
        const isMatch = await admin.comparePassword(password);
        if (!isMatch) {
            req.flash('error', 'Invalid email or password');
            return res.redirect('/auth/login');
        }

        // Create session
        req.session.adminId = admin._id;
        req.session.adminName = admin.name;
        req.session.adminEmail = admin.email;

        req.flash('success', 'Login successful! Welcome back.');
        res.redirect('/dashboard');
    } catch (error) {
        console.error('Login error:', error);
        req.flash('error', 'An error occurred during login');
        res.redirect('/auth/login');
    }
};

// Show forgot password page
exports.showForgotPassword = (req, res) => {
    res.render('auth/forgot-password', {
        title: 'Forgot Password',
        error: req.flash('error'),
        success: req.flash('success'),
    });
};

// Send OTP
exports.sendOTP = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            req.flash('error', 'Please provide your email address');
            return res.redirect('/auth/forgot-password');
        }

        const admin = await Admin.findOne({ email });
        if (!admin) {
            req.flash('error', 'No account found with this email address');
            return res.redirect('/auth/forgot-password');
        }

        // Generate and save OTP
        const otp = admin.generateOTP();
        await admin.save();

        // Send OTP via email
        const emailSent = await sendOTPEmail(email, otp, admin.name);

        if (!emailSent) {
            req.flash('error', 'Failed to send OTP. Please try again.');
            return res.redirect('/auth/forgot-password');
        }

        // Store email in session for verification
        req.session.resetEmail = email;

        req.flash('success', 'OTP has been sent to your email address');
        res.redirect('/auth/verify-otp');
    } catch (error) {
        console.error('Send OTP error:', error);
        req.flash('error', 'An error occurred while sending OTP');
        res.redirect('/auth/forgot-password');
    }
};

// Show verify OTP page
exports.showVerifyOTP = (req, res) => {
    if (!req.session.resetEmail) {
        req.flash('error', 'Please request a password reset first');
        return res.redirect('/auth/forgot-password');
    }

    res.render('auth/verify-otp', {
        title: 'Verify OTP',
        email: req.session.resetEmail,
        error: req.flash('error'),
        success: req.flash('success'),
    });
};

// Verify OTP
exports.verifyOTP = async (req, res) => {
    try {
        const { otp } = req.body;
        const email = req.session.resetEmail;

        if (!email) {
            req.flash('error', 'Session expired. Please try again.');
            return res.redirect('/auth/forgot-password');
        }

        if (!otp) {
            req.flash('error', 'Please enter the OTP');
            return res.redirect('/auth/verify-otp');
        }

        const admin = await Admin.findOne({ email });
        if (!admin) {
            req.flash('error', 'Invalid session');
            return res.redirect('/auth/forgot-password');
        }

        // Verify OTP
        const isValid = admin.verifyOTP(otp);
        if (!isValid) {
            req.flash('error', 'Invalid or expired OTP');
            return res.redirect('/auth/verify-otp');
        }

        // Store verified flag in session
        req.session.otpVerified = true;

        req.flash('success', 'OTP verified successfully. Please reset your password.');
        res.redirect('/auth/reset-password');
    } catch (error) {
        console.error('Verify OTP error:', error);
        req.flash('error', 'An error occurred while verifying OTP');
        res.redirect('/auth/verify-otp');
    }
};

// Show reset password page
exports.showResetPassword = (req, res) => {
    if (!req.session.otpVerified || !req.session.resetEmail) {
        req.flash('error', 'Please verify OTP first');
        return res.redirect('/auth/forgot-password');
    }

    res.render('auth/reset-password', {
        title: 'Reset Password',
        error: req.flash('error'),
        success: req.flash('success'),
    });
};

// Reset password
exports.resetPassword = async (req, res) => {
    try {
        const { password, confirmPassword } = req.body;
        const email = req.session.resetEmail;

        if (!req.session.otpVerified || !email) {
            req.flash('error', 'Invalid session');
            return res.redirect('/auth/forgot-password');
        }

        // Validate passwords
        if (!password || !confirmPassword) {
            req.flash('error', 'Please fill in all fields');
            return res.redirect('/auth/reset-password');
        }

        if (password.length < 6) {
            req.flash('error', 'Password must be at least 6 characters long');
            return res.redirect('/auth/reset-password');
        }

        if (password !== confirmPassword) {
            req.flash('error', 'Passwords do not match');
            return res.redirect('/auth/reset-password');
        }

        const admin = await Admin.findOne({ email });
        if (!admin) {
            req.flash('error', 'Admin not found');
            return res.redirect('/auth/forgot-password');
        }

        // Update password
        admin.password = password;
        admin.resetOTP = null;
        admin.otpExpiry = null;
        await admin.save();

        // Clear session
        delete req.session.resetEmail;
        delete req.session.otpVerified;

        req.flash('success', 'Password reset successful! Please login with your new password.');
        res.redirect('/auth/login');
    } catch (error) {
        console.error('Reset password error:', error);
        req.flash('error', 'An error occurred while resetting password');
        res.redirect('/auth/reset-password');
    }
};

// Logout
exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout error:', err);
        }
        res.redirect('/auth/login');
    });
};
