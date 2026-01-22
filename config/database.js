const mongoose = require('mongoose');
const dns = require('dns');

// Set DNS servers to Google's to prevent SRV lookup failures
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    console.log(`⚠️  App will continue without database. Please install MongoDB or use MongoDB Atlas.`);
    // Don't exit - allow app to run for testing
  }
};

module.exports = connectDB;
