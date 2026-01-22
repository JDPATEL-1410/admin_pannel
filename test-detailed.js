require('dotenv').config();
const mongoose = require('mongoose');

console.log('='.repeat(50));
console.log('MongoDB Connection Test - Detailed');
console.log('='.repeat(50));

const uri = process.env.MONGODB_URI;
console.log('\n1. Connection String (masked):');
console.log(uri.replace(/:[^:@]+@/, ':****@'));

console.log('\n2. Attempting connection...');
console.log('   Please wait up to 30 seconds...\n');

mongoose.connect(uri, {
    serverSelectionTimeoutMS: 30000,
    socketTimeoutMS: 30000,
})
    .then(() => {
        console.log('✅ SUCCESS! MongoDB Connected!');
        console.log('━'.repeat(50));
        console.log('Connection Details:');
        console.log('  Host:', mongoose.connection.host);
        console.log('  Database:', mongoose.connection.name);
        console.log('  Ready State:', mongoose.connection.readyState);
        console.log('━'.repeat(50));
        console.log('\n✅ Your MongoDB Atlas is configured correctly!');
        console.log('   You can now run: node seed.js');
        process.exit(0);
    })
    .catch((error) => {
        console.log('❌ CONNECTION FAILED!');
        console.log('━'.repeat(50));
        console.log('Error Details:');
        console.log('  Type:', error.name);
        console.log('  Message:', error.message);

        if (error.message.includes('authentication')) {
            console.log('\n🔍 Issue: Authentication Failed');
            console.log('Solutions:');
            console.log('  1. Verify username: pateljili9004_db_user');
            console.log('  2. Verify password: 1410');
            console.log('  3. Check Database Access in MongoDB Atlas');
        } else if (error.message.includes('ENOTFOUND') || error.message.includes('timeout')) {
            console.log('\n🔍 Issue: Network/Timeout Error');
            console.log('Solutions:');
            console.log('  1. Check your internet connection');
            console.log('  2. Whitelist your IP in Network Access');
            console.log('  3. Try "Allow Access from Anywhere" (0.0.0.0/0)');
            console.log('  4. Wait 2-3 minutes after changing Network Access');
        } else {
            console.log('\n🔍 Unknown Issue');
            console.log('Full Error:', error);
        }

        console.log('━'.repeat(50));
        process.exit(1);
    });
