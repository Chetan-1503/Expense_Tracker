const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

// Expense Schema
const expenseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    date: {
        type: Date,
        default: Date.now
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Expense = mongoose.model('Expense', expenseSchema);

// Budget Schema
const budgetSchema = new mongoose.Schema({
    amount: {
        type: Number,
        required: true,
        default: 0
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

const Budget = mongoose.model('Budget', budgetSchema);

// Routes - Expenses

// Get all expenses
app.get('/api/expenses', async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ date: -1 });
        res.json(expenses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create expense
app.post('/api/expenses', async (req, res) => {
    const expense = new Expense({
        name: req.body.name,
        amount: req.body.amount,
        date: req.body.date || new Date()
    });

    try {
        const newExpense = await expense.save();
        res.status(201).json(newExpense);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete expense
app.delete('/api/expenses/:id', async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);
        if (!expense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.json({ message: 'Expense deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Routes - Budget

// Get budget
app.get('/api/budget', async (req, res) => {
    try {
        let budget = await Budget.findOne();
        if (!budget) {
            budget = new Budget({ amount: 0 });
            await budget.save();
        }
        res.json(budget);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Set budget
app.post('/api/budget', async (req, res) => {
    try {
        let budget = await Budget.findOne();
        if (!budget) {
            budget = new Budget({ amount: req.body.amount });
        } else {
            budget.amount = req.body.amount;
            budget.updatedAt = new Date();
        }
        const updatedBudget = await budget.save();
        res.json(updatedBudget);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
