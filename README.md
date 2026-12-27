# Expense Tracker - MongoDB Setup Guide

## Project Structure
```
Expense_Tracker/
├── index.html         (Frontend)
├── script.js          (Frontend - Updated to use API)
├── style.css          (Styling)
├── server.js          (Node.js Express backend)
├── package.json       (Dependencies)
└── .env.example       (Copy to .env)
```

## Prerequisites
- Node.js (v20 or higher)
- MongoDB (local or cloud instance)

## Setup Instructions

### 1. Install MongoDB

**Option A: Local Installation**
- Download from: https://www.mongodb.com/try/download/community
- Install and start the MongoDB service

**Option B: MongoDB Atlas (Cloud)**
- Sign up at: https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get your connection string and update `.env`:
  ```
  MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/expense_tracker
  ```

### 2. Install Dependencies
In your project folder, run:
```bash
npm install
cp .env.example .env
```

### 3. Start the Server
```bash
npm start
```

Server will run on `http://localhost:5010`

You should see:
```
MongoDB connected
Server running on http://localhost:5010
```

### 4. Open the App
Open `http://localhost:5010` in your browser

## API Endpoints

### Expenses
- **GET** `/api/expenses` - Get all expenses
- **POST** `/api/expenses` - Create new expense
  ```json
  {
    "name": "Groceries",
    "amount": 500,
    "date": "2024-04-20T10:30:00Z"
  }
  ```
- **DELETE** `/api/expenses/:id` - Delete expense by ID

### Budget
- **GET** `/api/budget` - Get current budget
- **POST** `/api/budget` - Set budget
  ```json
  {
    "amount": 5000
  }
  ```

## Features
✅ Add, view, and delete expenses
✅ Set and track budget
✅ MongoDB database persistence
✅ Real-time UI updates
✅ Date/time tracking for each expense

## Troubleshooting

**"Cannot connect to MongoDB"**
- Check if MongoDB service is running
- Verify connection string in `.env`
- Check firewall settings

**"Port 5010 already in use"**
- Change PORT in `.env` to another port (e.g., 3000)
