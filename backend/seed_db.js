const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/user_db';

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(async () => {
        console.log('MongoDB Connected');

        console.log('Clearing existing data...');
        await User.deleteMany({});

        console.log('Seeding new data...');
        const user = new User({
            name: 'Madhuri',
            email: 'madhuri@gmail.com',
            password: 'password123',
            role: 'Admin',
            status: true
        });
        await user.save();
        console.log('User created successfully');

        process.exit(0);
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
