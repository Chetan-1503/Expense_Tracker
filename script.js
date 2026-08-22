const API_URL = 'http://localhost:5010/api';

const expenseForm = document.getElementById('expense-form');
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseList = document.getElementById('expense-list');
const totalAmountDisplay = document.getElementById('total-amount');
const transactionCountDisplay = document.getElementById('transaction-count');
const emptyMessage = document.getElementById('empty-message');
const budgetInput = document.getElementById('budget-input');
const budgetTargetDisplay = document.getElementById('budget-target');
const remainingStatDisplay = document.getElementById('remaining-stat');
const progressSection = document.getElementById('progress-section');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');

let expenses = [];
let budget = 0;

// Form submission
expenseForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value);

    if (name === '' || isNaN(amount) || amount <= 0) {
        return;
    }

    addExpense(name, amount);
});

// Add expense to database
async function addExpense(name, amount) {
    try {
        const response = await fetch(`${API_URL}/expenses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                amount,
                date: new Date()
            })
        });

        if (response.ok) {
            expenseNameInput.value = '';
            expenseAmountInput.value = '';
            expenseNameInput.focus();
            loadExpenses();
        }
    } catch (err) {
        console.error('Error adding expense:', err);
        alert('Failed to add expense');
    }
}

// Delete expense from database
async function deleteExpense(id) {
    try {
        const response = await fetch(`${API_URL}/expenses/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadExpenses();
        }
    } catch (err) {
        console.error('Error deleting expense:', err);
        alert('Failed to delete expense');
    }
}

// Load all expenses from database
async function loadExpenses() {
    try {
        const response = await fetch(`${API_URL}/expenses`);
        expenses = await response.json();
        updateUI();
    } catch (err) {
        console.error('Error loading expenses:', err);
    }
}

// Load budget from database
async function loadBudget() {
    try {
        const response = await fetch(`${API_URL}/budget`);
        const budgetData = await response.json();
        budget = budgetData.amount;
        budgetInput.value = budget > 0 ? budget : '';
        updateUI();
    } catch (err) {
        console.error('Error loading budget:', err);
    }
}

// Set budget
async function setBudget() {
    const budgetValue = parseFloat(budgetInput.value);
    
    if (isNaN(budgetValue) || budgetValue < 0) {
        alert('Please enter a valid budget amount');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/budget`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ amount: budgetValue })
        });

        if (response.ok) {
            budget = budgetValue;
            budgetInput.value = '';
            updateUI();
        }
    } catch (err) {
        console.error('Error setting budget:', err);
        alert('Failed to set budget');
    }
}

// Update UI with expenses
function updateUI() {
    expenseList.innerHTML = '';
    let total = 0;

    if (expenses.length === 0) {
        emptyMessage.style.display = 'block';
        expenseList.style.display = 'none';
    } else {
        emptyMessage.style.display = 'none';
        expenseList.style.display = 'flex';
        
        expenses.forEach(expense => {
            total += expense.amount;

            // Format date properly
            const expenseDate = new Date(expense.date);
            const dateString = expenseDate.toLocaleDateString() + ' ' + expenseDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const li = document.createElement('li');
            li.innerHTML = `
                <div class="expense-info">
                    <span>${expense.name}</span>
                    <span class="expense-date">${dateString}</span>
                </div>
                <span class="expense-amount">₹${expense.amount.toFixed(2)}</span>
                <button class="btn-delete" onclick="deleteExpense('${expense._id}')" title="Delete">✕</button>
            `;
            expenseList.appendChild(li);
        });
    }

    totalAmountDisplay.textContent = total.toFixed(2);
    budgetTargetDisplay.textContent = budget.toFixed(2);
    transactionCountDisplay.textContent = expenses.length;
    
    // Calculate remaining budget
    const remaining = budget - total;
    const remainingColor = remaining < 0 ? '#d9534f' : '#c4682f';
    remainingStatDisplay.textContent = `₹${Math.abs(remaining).toFixed(2)}`;
    remainingStatDisplay.style.color = remainingColor;
    
    // Update progress bar
    if (budget > 0) {
        const percentage = (total / budget) * 100;
        progressSection.style.display = 'block';
        progressFill.style.width = Math.min(percentage, 100) + '%';
        progressText.textContent = `${percentage.toFixed(1)}% of budget spent`;
    } else {
        progressSection.style.display = 'none';
    }
}

// Load data on page load
window.addEventListener('DOMContentLoaded', async () => {
    await loadBudget();
    await loadExpenses();
});