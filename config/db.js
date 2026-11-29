// Import the Mongoose module
var mongoose = require('mongoose');

// Register the expense model
require('../models/expense');

// Load the environment variables
require('dotenv').config();

// Get the database connection string
var URI = process.env.MONGODB_URI;

// Connect to the MongoDB database
mongoose.connect(URI);

// Check if the database connection is successful
mongoose.connection.on('connected', function () {
    console.log('Connected to MongoDB');
});

// Display an error if the connection fails
mongoose.connection.on('error', function (err) {
    console.log('MongoDB connection error: ' + err);
});
