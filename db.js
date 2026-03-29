const mysql = require('mysql2/promise');
const mongoose = require('mongoose');

// SQL Connection (MySQL) - For structured Patient Profiles
const sqlDB = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'PrathyuNVR@4477',
    database: 'medisync'
});

// NoSQL Connection (MongoDB) - For unstructured Chat History
const connectMongo = async () => {
    await mongoose.connect('mongodb://localhost:27017/medisync_chat');
    console.log("MongoDB connected for Chat Storage");
};

module.exports = { sqlDB, connectMongo };