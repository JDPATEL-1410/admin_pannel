// Middleware to check if admin is authenticated
const isAuthenticated = (req, res, next) => {
    if (req.session && req.session.adminId) {
        return next();
    }
    req.flash('error', 'Please login to access this page');
    res.redirect('/auth/login');
};

// Middleware to redirect if already logged in
const isGuest = (req, res, next) => {
    if (req.session && req.session.adminId) {
        return res.redirect('/dashboard');
    }
    next();
};

module.exports = { isAuthenticated, isGuest };
