const express = require('express');
require('dotenv').config();
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 5000 // Increased timeout
        });
        console.log('MongoDB Connected to', process.env.MONGO_URI);
    } catch (err) {
        console.error('MongoDB Connection Error:', err.message);
        console.log('Local MongoDB Connection Failed. Starting In-Memory Database...');
        try {
            const { MongoMemoryServer } = require('mongodb-memory-server');

            // Try to start on the default port 27017 to match user expectation
            // effectively "filling in" for the missing service
            const mongod = await MongoMemoryServer.create({
                instance: {
                    port: 27017,
                    dbName: 'user_management_db'
                }
            });

            const uri = mongod.getUri();
            console.log(`\n*** IN-MEMORY DATABASE STARTED ***`);
            console.log(`URI: ${uri}`);
            console.log(`You can connect Compass to: ${uri}`);
            console.log(`**********************************\n`);

            await mongoose.connect(uri, {
                useNewUrlParser: true,
                useUnifiedTopology: true
            });
            console.log('MongoDB Connected to In-Memory Instance');
        } catch (innerErr) {
            console.error('Failed to start in-memory database:', innerErr);
        }
    }
};

connectDB();

// Routes
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Import API routes
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
