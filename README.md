# Expense Tracker - MongoDB Setup Guide

## Project Structure
```
expess_tracker/
├── index.html         (Frontend)
├── script.js          (Frontend - Updated to use API)
├── style.css          (Styling)
├── server.js          (Node.js Express backend)
├── package.json       (Dependencies)
└── .env               (Configuration)
```

## Prerequisites
- Node.js (v14 or higher)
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
Navigate to your project folder and run:
```bash
npm install
```

### 3. Start the Server
```bash
npm start
```

Server will run on `http://localhost:5000`

You should see:
```
MongoDB connected
Server running on http://localhost:5000
```

### 4. Open Frontend
Open `index.html` in your browser (or use Live Server extension)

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

**"CORS error"**
- CORS is enabled in server.js
- Make sure you're accessing through localhost

**"Port 5000 already in use"**
- Change PORT in `.env` to another port (e.g., 3000)
