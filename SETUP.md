# 🚀 Quick Setup Guide

## Step 1: Install Node.js

1. Download Node.js from: https://nodejs.org/
2. Install the LTS (Long Term Support) version
3. Verify installation by opening a new terminal and running:
   ```bash
   node --version
   npm --version
   ```

## Step 2: Install MongoDB

### Option A: Local Installation
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Install and start MongoDB service
3. MongoDB will run on: `mongodb://localhost:27017`

### Option B: MongoDB Atlas (Cloud - Recommended for beginners)
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a free cluster
4. Get your connection string
5. Update `MONGODB_URI` in `.env` file

## Step 3: Configure Email (Gmail)

1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security** → **2-Step Verification** (enable if not already)
3. Scroll to **App passwords**
4. Select app: **Mail**
5. Select device: **Other** (enter "Admin Panel")
6. Click **Generate**
7. Copy the 16-character password

## Step 4: Setup Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```

2. Edit `.env` file and update:
   ```env
   # Your MongoDB connection string
   MONGODB_URI=mongodb://localhost:27017/admin_panel_db
   
   # Your Gmail address
   EMAIL_USER=your_email@gmail.com
   
   # Your Gmail App Password (16 characters from Step 3)
   EMAIL_PASSWORD=abcd efgh ijkl mnop
   ```

## Step 5: Install Dependencies

Open terminal in the `backend` folder and run:
```bash
npm install
```

This will install all required packages.

## Step 6: Create Default Admin User

Run the seeder script:
```bash
node seed.js
```

You should see:
```
✅ Default admin created successfully!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📧 Email: admin@example.com
🔑 Password: admin123
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## Step 7: Start the Application

### Development Mode (with auto-restart):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

## Step 8: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

Login with:
- **Email:** admin@example.com
- **Password:** admin123

⚠️ **Important:** Change your password immediately after first login!

## 🎉 You're All Set!

The admin panel is now running. You can:
- ✅ Manage your profile
- ✅ Create categories
- ✅ Create subcategories
- ✅ Create extra categories
- ✅ Test forgot password with OTP
- ✅ Change your password

## 🐛 Troubleshooting

### "npm is not recognized"
- Node.js is not installed or not in PATH
- Restart your terminal after installing Node.js

### "MongoDB connection error"
- Make sure MongoDB is running
- Check your `MONGODB_URI` in `.env`

### "Email not sending"
- Verify Gmail App Password is correct
- Check 2-Step Verification is enabled
- Make sure EMAIL_USER and EMAIL_PASSWORD are set correctly

### "Port 3000 already in use"
- Change PORT in `.env` to another number (e.g., 3001)
- Or stop the process using port 3000

## 📞 Need Help?

Check the full README.md for detailed documentation and API endpoints.

---

**Happy Coding! 🚀**
