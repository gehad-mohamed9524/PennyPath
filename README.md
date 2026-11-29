# PennyPath

## About the Project

PennyPath is a personal expense tracker web application that allows users to manage their daily expenses, calculate their total spending, and track their remaining budget through a simple and user-friendly interface.

## Features

- Home page introducing the application.
- View all expenses stored in the database.
- Add new expenses.
- Edit existing expenses.
- Delete expenses with a confirmation page.
- Consistent navigation bar and footer.
- Responsive design using Bootstrap.
- Automatically calculates the total amount spent.
- Allows users to enter a spending budget.
- Calculates the remaining budget based on recorded expenses.
Note: The budget is temporary and needs to be entered again when the page is reloaded. Expense records are stored permanently in MongoDB.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- ExpressJS
- EJS
- Bootstrap
- MongoDB Atlas
- Mongoose
- Git and GitHub

## Project Structure

- `bin/` – Application startup file.
- `config/` – Database connection configuration.
- `models/` – Expense schema and model.
- `public/` – CSS and static files.
- `routes/` – Application routes and CRUD operations.
- `views/` – EJS pages and shared partials.
- `app.js` – Main application file.
- `.gitignore` – Excludes unnecessary and sensitive files.

## CRUD Operations

- **Create:** Add a new expense to the database.
- **Read:** Retrieve and display existing expenses.
- **Update:** Modify the details of an existing expense.
- **Delete:** Remove an expense after user confirmation.

## Styling

- Bootstrap (https://getbootstrap.com/) was used for responsive layouts and UI components.
- Custom CSS was created specifically for PennyPath to provide a unique design and appearance.


## Developer

Gehad Mohamed

INFR3120 – Web and Scripting

Assignment 3 – CRUD Operations
