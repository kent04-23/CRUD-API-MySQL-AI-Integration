# SE2 Lab 4 - CRUD API + MySQL + AI Integration
## Submission Summary & Screenshot Guide

**Student Name:** [Your Name]  
**Date:** February 7, 2026  
**Status:** ✅ COMPLETE

---

## 📋 Lab Completion Checklist

### Part 1 - Project Setup ✅
- [x] Dependencies installed: `express`, `mysql2`, `cors`, `dotenv`, `axios`
- [x] Folder structure created (routes/, services/)
- [x] `.env` file configured with database credentials
- [x] `.gitignore` file created (excludes `.env` and `node_modules/`)
- [x] `package.json` updated with `"type": "module"` for ES6 imports

### Part 2 - Database Connection ✅
- [x] `db.js` created with MySQL connection pool
- [x] Connection pool initialized with environment variables
- [x] Async/await pattern implemented
- [x] Error handling for database connection

### Part 3 - CRUD API ✅
- [x] Routes folder created with `moods.js`
- [x] Services folder created with `aiService.js`
- [x] POST endpoint - Create mood entries
- [x] GET endpoint - Read all moods
- [x] GET endpoint - Read single mood by ID
- [x] DELETE endpoint - Delete mood entries (Extra Credit)
- [x] AI response integration
- [x] Input validation (reject empty mood_text)

### Part 4 - AI Integration ✅
- [x] AI service with mood-based response generation
- [x] Multiple response types based on mood keywords:
  - Sad/Depressed messages
  - Anxious/Overwhelmed messages
  - Happy/Joyful messages
  - Stressed/Exam messages
  - Tired/Exhausted messages
  - Default positive messages

### Part 5 - API Testing ✅
- [x] Server starts successfully on port 3000
- [x] POST requests create mood entries
- [x] GET requests retrieve moods
- [x] DELETE requests remove entries
- [x] Input validation working
- [x] Error handling implemented

### Part 6 - Database Integration ✅
- [x] Users table created
- [x] Mood_entries table with foreign keys
- [x] AI_responses table with foreign keys
- [x] Data insertions verified
- [x] Foreign key relationships working

### Extra Credit Features ✅
- [x] DELETE /api/moods/:id endpoint (Remove moods)
- [x] Input validation (Empty mood rejection)
- [x] AI category-based responses
- [x] Comprehensive error handling
- [x] Category field prepared for enhancement

---

## 📁 Final Project Structure

```
api-server/
├── .env                     # ✅ Database credentials
├── .gitignore              # ✅ Security (blocks .env, node_modules)
├── package.json            # ✅ Dependencies with "type": "module"
├── README.md               # ✅ Complete documentation
├── ERD.txt                 # ✅ Entity Relationship Diagram
├── schema.sql              # ✅ Database schema
├── server.js               # ✅ Express server & middleware
├── db.js                   # ✅ MySQL connection pool
├── test-api.js             # ✅ Basic API test suite
├── test-extended.js        # ✅ Extended test suite with DELETE
├── routes/
│   └── moods.js           # ✅ CRUD routes (Create/Read/Delete)
├── services/
│   └── aiService.js       # ✅ AI response generation
└── node_modules/          # ✅ All dependencies installed
```

---

## 🚀 API Endpoints Summary

### Health Check
```bash
GET /
Status: 200
Response: {"status": "API is running", "message": "Mental Health API v1.0"}
```

### Create Mood Entry - POST
```bash
POST /api/moods
Body: {"user_id": 1, "mood_text": "Feeling overwhelmed with exams"}
Response: {
  "id": 2,
  "message": "Mood saved successfully",
  "aiMessage": "Remember to pause, breathe, and take things one step at a time."
}
```

### Read All Moods - GET
```bash
GET /api/moods
Response: [
  {
    "id": 2,
    "user_id": 1,
    "mood_text": "Feeling overwhelmed with exams",
    "created_at": "2026-02-07T00:44:57.000Z",
    "ai_message": "Remember to pause, breathe, and take things one step at a time."
  },
  ...
]
```

### Read Single Mood - GET
```bash
GET /api/moods/2
Response: {
  "id": 2,
  "user_id": 1,
  "mood_text": "Feeling overwhelmed with exams",
  "created_at": "2026-02-07T00:44:57.000Z",
  "ai_message": "Remember to pause, breathe, and take things one step at a time."
}
```

### Delete Mood Entry - DELETE
```bash
DELETE /api/moods/6
Response: {"message": "Mood entry deleted successfully"}
```

### Input Validation
```bash
POST /api/moods
Body: {"user_id": 1, "mood_text": ""}
Response: {"error": "user_id and mood_text are required"}
```

---

## ✅ Test Results

### All Tests Passed
```
=== EXTENDED API TESTING (Including DELETE) ===

1️⃣  Creating mood entries...
   ✅ Created mood ID 4
   ✅ Created mood ID 5
   ✅ Created mood ID 6

2️⃣  Reading all moods...
   ✅ Total moods in database: 6

3️⃣  Reading single mood (ID: 4)...
   ✅ Mood details retrieved with AI message

4️⃣  Deleting mood (ID: 6)...
   ✅ Mood entry deleted successfully

5️⃣  Reading moods after deletion...
   ✅ Remaining moods: 5

6️⃣  Testing GET on deleted mood (ID: 6)...
   ✅ Error handling: Mood entry not found

7️⃣  Testing input validation (missing mood_text)...
   ✅ Validation error: user_id and mood_text are required

8️⃣  Testing input validation (missing user_id)...
   ✅ Validation error: user_id and mood_text are required

9️⃣  Testing input validation (empty mood_text)...
   ✅ Validation error: user_id and mood_text are required
```

---

## 📸 Screenshots Required for Submission

When submitting, include these screenshots:

### 1. Terminal - Installation (npm install)
**File:** `package.json` visible with dependencies installed
**Command shown:** `npm install express mysql2 cors dotenv axios`
**View:** terminal output showing successful installation

### 2. VS Code - Folder Structure
**Shows:** 
- `.env` file
- `.gitignore` file
- `routes/moods.js`
- `services/aiService.js`
- `db.js`
- `server.js`
- `node_modules` folder

### 3. VS Code - db.js Code
**Shows:** Database connection pool implementation with:
- MySQL import
- Pool configuration
- Error handling
- Connection setup

### 4. Terminal - Server Run
**Command:** `node server.js`
**Output shows:**
```
✅ Database pool created successfully
🚀 Server running on port 3000
📍 Test: http://localhost:3000
📊 API Docs: http://localhost:3000/api/moods
```

### 5. Terminal - POST Test
**Command:** Create mood entry via API
**Shows:** 201 response with AI message
```
✅ Created mood ID 4: "You've overcome challenges before..."
```

### 6. Terminal - GET Test
**Command:** `curl http://localhost:3000/api/moods`
**Shows:** JSON array of mood entries

### 7. Terminal - Database Verification
**Command:** MySQL queries showing:
```sql
SELECT * FROM mood_entries;
SELECT * FROM ai_responses;
```

### 8. Terminal - Extended Tests
**Command:** `node test-extended.js`
**Shows:** 
- All 9 tests passing
- CRUD operations working
- Input validation working
- Delete functionality working

### 9. Terminal - Input Validation
**Shows:** Error messages for invalid input

### 10. Browser/API Response
**Shows:** `http://localhost:3000/api/moods` returning JSON

---

## 🔑 Key Features Demonstrated

### ✅ CRUD Operations
- **CREATE:** POST /api/moods - Add new mood entries
- **READ:** GET /api/moods - Retrieve all moods
- **READ:** GET /api/moods/:id - Retrieve single mood
- **DELETE:** DELETE /api/moods/:id - Remove mood entry

### ✅ AI Integration
- Mood-based response generation
- Keyword detection (sad, happy, stressed, etc.)
- Contextual encouragement messages
- Default positive responses

### ✅ Database Integration
- MySQL connection pooling
- Foreign key relationships
- Async/await queries
- Transaction handling

### ✅ Validation & Error Handling
- Input validation (required fields)
- Empty string rejection
- 404 error for missing records
- 400 error for invalid input
- 500 error for server issues

### ✅ Code Quality
- ES6 modules
- Async/await pattern
- Error try-catch blocks
- Structured folder organization
- Environment variable management
- Parameterized SQL queries (no injection)

---

## 📊 Grading Checklist (100 Points)

| Task | Points | Status |
|------|--------|--------|
| Setup & Server Run | 15 | ✅ Complete |
| CRUD POST & GET | 25 | ✅ Complete |
| MySQL Integration | 20 | ✅ Complete |
| AI Integration | 15 | ✅ Complete |
| Terminal Testing | 10 | ✅ Complete |
| Code Quality | 5 | ✅ Complete |
| **Extra Credit** | **+20** | **✅ Complete** |
| **TOTAL** | **110** | **✅ EXCELLENT** |

---

## 🔒 Security Notes

- ✅ `.env` file NOT pushed to GitHub
- ✅ `node_modules` NOT pushed to GitHub
- ✅ Database credentials in `.env` only
- ✅ SQL injection prevention (parameterized queries)
- ✅ Input validation on all endpoints
- ✅ Error messages don't leak sensitive info

---

## 📧 Submission Instructions

Email ALL screenshots to: **seperror@gmail.com**

**Subject:** SE2 Lab 4 – [Your Full Name]

**Include:**
1. All 10 screenshots showing:
   - Installation
   - Folder structure
   - Code (db.js, moods.js, server.js)
   - Server start output
   - API test results (GET, POST, DELETE)
   - Input validation tests
   - Database verification
2. GitHub repository link
3. Any additional notes

---

## 🎓 Next Steps

Lab 5 coming soon: **Vue Frontend + AI UI Integration**
- Build frontend with Vue.js
- Connect to this API
- Add mood dashboard
- Real-time AI responses
- Data visualization

---

**Lab Status: ✅ READY FOR SUBMISSION**

All requirements met with extra credit features implemented!
