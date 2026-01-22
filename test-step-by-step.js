require('dotenv').config();
const mongoose = require('mongoose');

// Try connection without database name first
const baseUri = 'mongodb+srv://pateljili9004_db_user:admin001@cluster0.syxha7f.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

console.log('Testing basic connection (no database specified)...\n');

mongoose.connect(baseUri, {
    serverSelectionTimeoutMS: 30000,
})
    .then(() => {
        console.log('✅ Basic connection successful!');
        console.log('Host:', mongoose.connection.host);
        console.log('\nNow testing with database name...');

        mongoose.connection.close();

        const fullUri = 'mongodb+srv://pateljili9004_db_user:admin001@cluster0.syxha7f.mongodb.net/admin_panel_db?retryWrites=true&w=majority&appName=Cluster0';

        return mongoose.connect(fullUri, {
            serverSelectionTimeoutMS: 30000,
        });
    })
    .then(() => {
        console.log('✅ Full connection successful!');
        console.log('Database:', mongoose.connection.name);
        console.log('\n🎉 Everything is working! Run: node seed.js');
        process.exit(0);
    })
    .catch((error) => {
        console.log('❌ Error:', error.message);

        if (error.message.includes('Authentication failed') || error.message.includes('auth')) {
            console.log('\n⚠️  Authentication Issue:');
            console.log('Please verify in MongoDB Atlas:');
            console.log('1. Database Access → Check username and password');
            console.log('2. Make sure user has "readWrite" permissions');
            console.log('3. Password might need URL encoding if it has special characters');
        }

        process.exit(1);
    });
