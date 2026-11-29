// Import Express
var express = require('express');
var router = express.Router();

// Import Mongoose and the expense model
var mongoose = require('mongoose');
var Expense = mongoose.model('Expense');

// Get all expenses from the database
router.get('/', function(req, res, next) {
    Expense.find({}).then(function(expenses) {
        res.render('expenses', {
            title: 'My Expenses',
            expenses: expenses
        });
    }).catch(function(err) {
        next(err);
    });
});






// Export the router
module.exports = router;