// Import Express
var express = require('express');
var router = express.Router();

// Import Mongoose and the expense model
var mongoose = require('mongoose');
var Expense = mongoose.model('Expense');

// Get all expenses from the database
router.get('/', function(req, res, next) {
    Expense.find({}).then(function(expenses) {
    // Variable to store the total amount spent
    var totalExpenses = 0;

    // Loop through all expenses and add their amounts
    for (var i = 0; i < expenses.length; i++) {
     totalExpenses = totalExpenses + expenses[i].amount;
    }
        // Display the expenses page with all expenses and the total amount
        res.render('expenses', {
            title: 'My Expenses',
            expenses: expenses,
            totalExpenses: totalExpenses
        });
    }).catch(function(err) {
        next(err);
    });
});

// Display the add expense form
router.get('/add', function(req, res, next) {
    res.render('add', {
        title: 'Add Expense'
    });
});

// Save a new expense to the database
router.post('/add', function(req, res, next) {

    // Create a new expense using the submitted form data
    var newExpense = new Expense({
        name: req.body.name,
        category: req.body.category,
        amount: req.body.amount,
        date: req.body.date,
        description: req.body.description
    });

    // Save the new expense to MongoDB
    newExpense.save().then(function() {

        // Return to the expenses page after saving
        res.redirect('/expenses');

    }).catch(function(err) {

        // Handle errors if the expense cannot be saved
        next(err);

    });
});

// Display the edit form for the selected expense
router.get('/edit/:id', function(req, res, next) {

    // Get the ID of the selected expense
    var id = req.params.id;

    // Find the expense in the database using its ID
    Expense.findById(id).then(function(expense) {

        // Display the edit page with the existing expense details
        res.render('edit', {
            title: 'Edit Expense',
            expense: expense
        });

    }).catch(function(err) {

        // Handle errors when retrieving the expense
        next(err);

    });
});


// Update an existing expense in the database
router.post('/edit/:id', function(req, res, next) {

    // Get the ID of the selected expense
    var id = req.params.id;

    // Get the updated details from the submitted form
    var updatedExpense = {
        name: req.body.name,
        category: req.body.category,
        amount: req.body.amount,
        date: req.body.date,
        description: req.body.description
    };

    // Find the expense by its ID and update its details
    Expense.findByIdAndUpdate(id, updatedExpense).then(function() {

        // Return to the expenses page after updating
        res.redirect('/expenses');

    }).catch(function(err) {

        // Handle errors if the expense cannot be updated
        next(err);

    });
});

// Display the delete confirmation page
router.get('/delete/:id', function(req, res, next) {

    // Get the ID of the selected expense
    var id = req.params.id;

    // Find the selected expense in the database
    Expense.findById(id).then(function(expense) {

        // Display the confirmation page with the expense details
        res.render('delete', {
            title: 'Delete Expense',
            expense: expense
        });

    }).catch(function(err) {

        // Handle errors when retrieving the expense
        next(err);

    });
});

// Delete the selected expense from the database
router.post('/delete/:id', function(req, res, next) {

    // Get the ID of the selected expense
    var id = req.params.id;

    // Find and delete the expense using its ID
    Expense.findByIdAndDelete(id).then(function() {

        // Return to the expenses page after deleting
        res.redirect('/expenses');

    }).catch(function(err) {

        // Handle errors if the expense cannot be deleted
        next(err);

    });
});


module.exports = router;