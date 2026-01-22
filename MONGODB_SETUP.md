# MongoDB Setup Guide

## Option 1: Use MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free account
3. Create a new cluster (free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/admin_panel_db?retryWrites=true&w=majority
   ```
7. Replace `username` and `password` with your credentials

## Option 2: Install MongoDB Locally (Windows)

1. Download MongoDB Community Server from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Run the installer (choose "Complete" installation)
3. Install as a Windows Service
4. MongoDB will start automatically
5. Your connection string in `.env` should be:
   ```
   MONGODB_URI=mongodb://localhost:27017/admin_panel_db
   ```

## Quick Test

After setup, run:
```bash
npm run dev
```

You should see: `✅ MongoDB Connected`
