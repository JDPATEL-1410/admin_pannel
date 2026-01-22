require('dotenv').config();
const mongoose = require('mongoose');

console.log('Testing MongoDB Connection...');
console.log('Connection String:', process.env.MONGODB_URI.replace(/:[^:@]+@/, ':****@'));

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('✅ MongoDB Connected Successfully!');
        console.log('Host:', mongoose.connection.host);
        console.log('Database:', mongoose.connection.name);
        process.exit(0);
    })
    .catch((error) => {
        console.error('❌ MongoDB Connection Failed!');
        console.error('Error Name:', error.name);
        console.error('Error Message:', error.message);
        console.error('\nPossible solutions:');
        console.error('1. Check if your IP address is whitelisted in MongoDB Atlas');
        console.error('2. Verify your username and password are correct');
        console.error('3. Make sure Network Access is configured in MongoDB Atlas');
        process.exit(1);
    });
