# 🚀 Admin Panel Management System

A comprehensive, feature-rich Admin Panel Management System built with **Node.js**, **Express.js**, and **MongoDB**. This system provides complete authentication, authorization, and CRUD operations for managing hierarchical categories.

## ✨ Features

### 🔐 Authentication & Security
- ✅ **Admin Login** with email & password
- ✅ **Bcrypt Password Encryption**
- ✅ **Session-based Authentication**
- ✅ **Forgot Password** with OTP verification
- ✅ **Email OTP** sent via Nodemailer (5-minute expiry)
- ✅ **Password Reset** after OTP verification
- ✅ **Change Password** with old password verification

### 📊 Dashboard
- ✅ Statistics cards showing total counts
- ✅ Recent activity tracking
- ✅ Beautiful gradient UI with animations
- ✅ Responsive design

### 👤 Profile Management
- ✅ View and update profile
- ✅ Profile image upload
- ✅ Email and name editing
- ✅ Account information display

### 📁 Category Management (CRUD)
- ✅ Create, Read, Update, Delete categories
- ✅ Status management (Active/Inactive)
- ✅ Description field
- ✅ Validation and duplicate checking

### 📂 Subcategory Management (CRUD)
- ✅ Full CRUD operations
- ✅ Category relationship (dropdown selection)
- ✅ Unique subcategory names per category
- ✅ Populated data display

### 📦 Extra Category Management (CRUD)
- ✅ Three-level hierarchy (Category → Subcategory → Extra Category)
- ✅ Dynamic subcategory loading via AJAX
- ✅ MongoDB populate() for joining 3 tables
- ✅ Comprehensive validation

### 🔔 Flash Messages
- ✅ Success messages (Insert, Update, Delete)
- ✅ Error messages
- ✅ Auto-dismiss after 5 seconds
- ✅ Beautiful animated notifications

## 🛠 Technology Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** Express Session
- **Email Service:** Nodemailer
- **Template Engine:** EJS
- **Security:** bcrypt, dotenv
- **File Upload:** Multer
- **Flash Messages:** connect-flash
- **Styling:** Modern CSS with gradients and animations

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher)
- **MongoDB** (running locally or MongoDB Atlas)
- **Gmail Account** (for sending OTP emails)

## 🚀 Installation & Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/admin_panel_db

# Session Secret
SESSION_SECRET=your_super_secret_session_key_change_this_in_production

# Email Configuration (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password

# OTP Configuration
OTP_EXPIRY_MINUTES=5

# Application URL
APP_URL=http://localhost:3000
```

### 4. Gmail App Password Setup

To send OTP emails, you need to create an **App Password** for Gmail:

1. Go to your Google Account settings
2. Navigate to **Security** → **2-Step Verification**
3. Scroll down to **App passwords**
4. Generate a new app password for "Mail"
5. Copy the 16-character password
6. Paste it in the `.env` file as `EMAIL_PASSWORD`

### 5. Start MongoDB

Make sure MongoDB is running:

```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
```

### 6. Seed Default Admin User

Create the default admin account:

```bash
node seed.js
```

**Default Credentials:**
- **Email:** admin@example.com
- **Password:** admin123

⚠️ **Important:** Change the password after first login!

### 7. Start the Application

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The application will be available at: **http://localhost:3000**

## 📁 Project Structure

```
backend/
├── config/
│   ├── database.js          # MongoDB connection
│   └── email.js             # Nodemailer configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── dashboardController.js
│   ├── profileController.js
│   ├── categoryController.js
│   ├── subcategoryController.js
│   └── extraCategoryController.js
├── middleware/
│   ├── auth.js              # Authentication middleware
│   └── upload.js            # File upload middleware
├── models/
│   ├── Admin.js             # Admin schema
│   ├── Category.js
│   ├── Subcategory.js
│   └── ExtraCategory.js
├── routes/
│   ├── auth.js
│   ├── dashboard.js
│   ├── profile.js
│   ├── category.js
│   ├── subcategory.js
│   └── extraCategory.js
├── views/
│   ├── auth/                # Login, forgot password, OTP, reset
│   ├── dashboard/
│   ├── profile/
│   ├── category/
│   ├── subcategory/
│   ├── extra-category/
│   ├── partials/            # Sidebar, header, flash
│   ├── errors/              # 404, 500 pages
│   └── layout.ejs
├── public/
│   ├── css/
│   │   └── style.css        # Modern, premium styling
│   ├── js/
│   │   └── main.js          # Client-side JavaScript
│   └── uploads/
│       └── profiles/        # Profile images
├── .env                     # Environment variables
├── .env.example             # Environment template
├── server.js                # Main application file
├── seed.js                  # Database seeder
└── package.json
```

## 🎯 Usage Guide

### 1. Login
- Navigate to `http://localhost:3000`
- Use default credentials or your admin account
- You'll be redirected to the dashboard

### 2. Dashboard
- View statistics for all categories
- See recent activity
- Quick navigation to all modules

### 3. Manage Categories
- **Create:** Click "Add Category" button
- **View:** See all categories in a table
- **Edit:** Click edit icon on any category
- **Delete:** Click delete icon (with confirmation)

### 4. Manage Subcategories
- Select a parent category from dropdown
- Create subcategories under categories
- Edit and delete as needed

### 5. Manage Extra Categories
- Select category first
- Subcategories load dynamically via AJAX
- Select subcategory
- Create extra category

### 6. Profile Management
- Update your name and email
- Upload profile image
- View account information

### 7. Change Password
- Enter current password
- Set new password
- Confirm new password

### 8. Forgot Password Flow
1. Click "Forgot Password" on login page
2. Enter your email
3. Check email for 6-digit OTP
4. Enter OTP (valid for 5 minutes)
5. Set new password
6. Login with new credentials

## 🎨 Design Features

- ✨ **Modern Gradient UI** with purple/blue theme
- 🎭 **Smooth Animations** and transitions
- 📱 **Fully Responsive** design
- 🌙 **Premium Dark Sidebar**
- 💫 **Glassmorphism Effects**
- 🎯 **Intuitive Navigation**
- 🔔 **Beautiful Flash Messages**
- 📊 **Interactive Dashboard Cards**

## 🔒 Security Features

- ✅ Bcrypt password hashing (10 salt rounds)
- ✅ Session-based authentication
- ✅ Protected routes with middleware
- ✅ OTP expiry validation
- ✅ CSRF protection ready
- ✅ Input validation and sanitization
- ✅ Secure file upload handling

## 🗄️ Database Relationships

```
Category
  ↓
Subcategory (references Category)
  ↓
ExtraCategory (references Category + Subcategory)
```

Using MongoDB's `populate()` method for efficient data joining.

## 📧 Email Templates

Beautiful HTML email templates with:
- Gradient headers
- Professional styling
- OTP display box
- Security warnings
- Responsive design

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod
```

### Email Not Sending
- Check Gmail App Password is correct
- Ensure 2-Step Verification is enabled
- Verify EMAIL_USER and EMAIL_PASSWORD in .env

### Port Already in Use
```bash
# Change PORT in .env file
PORT=3001
```

### Session Issues
- Clear browser cookies
- Check SESSION_SECRET is set in .env

## 📝 API Endpoints

### Authentication
- `GET /auth/login` - Login page
- `POST /auth/login` - Login submission
- `GET /auth/forgot-password` - Forgot password page
- `POST /auth/forgot-password` - Send OTP
- `GET /auth/verify-otp` - OTP verification page
- `POST /auth/verify-otp` - Verify OTP
- `GET /auth/reset-password` - Reset password page
- `POST /auth/reset-password` - Reset password
- `GET /auth/logout` - Logout

### Dashboard
- `GET /dashboard` - Dashboard page

### Profile
- `GET /profile` - Profile page
- `POST /profile/update` - Update profile
- `GET /profile/change-password` - Change password page
- `POST /profile/change-password` - Change password

### Category
- `GET /category` - List categories
- `GET /category/create` - Create form
- `POST /category/create` - Create category
- `GET /category/edit/:id` - Edit form
- `POST /category/edit/:id` - Update category
- `POST /category/delete/:id` - Delete category

### Subcategory
- `GET /subcategory` - List subcategories
- `GET /subcategory/create` - Create form
- `POST /subcategory/create` - Create subcategory
- `GET /subcategory/edit/:id` - Edit form
- `POST /subcategory/edit/:id` - Update subcategory
- `POST /subcategory/delete/:id` - Delete subcategory

### Extra Category
- `GET /extra-category` - List extra categories
- `GET /extra-category/create` - Create form
- `POST /extra-category/create` - Create extra category
- `GET /extra-category/subcategories/:categoryId` - Get subcategories (AJAX)
- `GET /extra-category/edit/:id` - Edit form
- `POST /extra-category/edit/:id` - Update extra category
- `POST /extra-category/delete/:id` - Delete extra category

## 🎓 Learning Resources

This project demonstrates:
- MVC Architecture in Node.js
- MongoDB relationships with Mongoose
- Session-based authentication
- Email integration with Nodemailer
- File uploads with Multer
- EJS templating
- RESTful API design
- Modern CSS techniques
- Client-side JavaScript

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created with ❤️ for learning and demonstration purposes.

## 🙏 Acknowledgments

- Express.js team
- MongoDB team
- Nodemailer contributors
- Font Awesome for icons
- Google Fonts for Inter font

---

**Happy Coding! 🚀**
