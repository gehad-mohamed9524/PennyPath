// Import the Mongoose module
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the expense schema
const ExpenseSchema = new Schema({
    name: String,
    category: String,
    amount: Number,
    date: Date,
    description: String
});

// Create the expense model
mongoose.model('Expense', ExpenseSchema);