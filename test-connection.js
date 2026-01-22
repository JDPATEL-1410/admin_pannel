// Quick MongoDB Connection Test
require('dotenv').config();
const mongoose = require('mongoose');

console.log('🔍 Testing MongoDB Connection...\n');
console.log('Connection String:', process.env.MONGODB_URI.replace(/:[^:@]+@/, ':****@'));
console.log('\n⏳ Attempting to connect...\n');

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('✅ SUCCESS! MongoDB Connected!');
        console.log('✅ Your IP is whitelisted!');
        console.log('✅ Connection is working!\n');
        console.log('👉 Now run: node seed.js');
        process.exit(0);
    })
    .catch((error) => {
        console.log('❌ CONNECTION FAILED!\n');
        console.log('Error:', error.message);
        console.log('\n📋 Common Solutions:\n');
        console.log('1. ⚠️  Whitelist your IP in MongoDB Atlas');
        console.log('   → Go to: https://cloud.mongodb.com/');
        console.log('   → Network Access → Add IP Address');
        console.log('   → Allow Access from Anywhere (0.0.0.0/0)');
        console.log('   → Wait 2-3 minutes\n');
        console.log('2. 🔌 Check your internet connection\n');
        console.log('3. 🚫 Disable VPN if using one\n');
        console.log('4. 💻 Use local MongoDB instead');
        console.log('   → Download: https://www.mongodb.com/try/download/community');
        console.log('   → Update .env: MONGODB_URI=mongodb://localhost:27017/admin_panel_db\n');
        console.log('📖 See WHITELIST_IP.md for detailed instructions');
        process.exit(1);
    });
