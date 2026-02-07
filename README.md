# SE2 Lab 4 - CRUD API + MySQL + AI Integration

## 📋 Lab Overview
This is a Mental Health API built with Node.js + Express + MySQL that demonstrates:
- ✅ CRUD Operations (Create, Read, Update, Delete)
- ✅ MySQL Database Integration
- ✅ AI-based Response Generation
- ✅ Input Validation
- ✅ RESTful API Design

## 📁 Project Structure
```
api-server/
├── .env                 # Database configuration (DO NOT PUSH)
├── .gitignore          # Excludes node_modules and .env
├── package.json        # Dependencies
├── server.js           # Express server with routes
├── db.js               # MySQL connection pool
├── ERD.txt             # Entity Relationship Diagram
├── schema.sql          # Database schema
├── test-api.js         # API testing script
├── routes/
│   └── moods.js        # CRUD routes for mood entries
└── services/
    └── aiService.js    # AI response generation
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP  
);
```

### Mood Entries Table
```sql
CREATE TABLE mood_entries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  mood_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### AI Responses Table
```sql
CREATE TABLE ai_responses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mood_entry_id INT NOT NULL,
  ai_message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (mood_entry_id) REFERENCES mood_entries(id) ON DELETE CASCADE
);
```

## 🚀 API Endpoints

### 1. Health Check
```
GET /
Response: { "status": "API is running", "message": "Mental Health API v1.0" }
```

### 2. Create Mood Entry (POST)
```
POST /api/moods
Content-Type: application/json

{
  "user_id": 1,
  "mood_text": "Feeling overwhelmed with exams"
}

Response:
{
  "id": 2,
  "message": "Mood saved successfully",
  "aiMessage": "Remember to pause, breathe, and take things one step at a time."
}
```

### 3. Read All Moods (GET)
```
GET /api/moods

Response:
[
  {
    "id": 2,
    "user_id": 1,
    "mood_text": "Feeling overwhelmed with exams",
    "created_at": "2026-02-07T00:44:57.000Z",
    "ai_message": "Remember to pause, breathe, and take things one step at a time."
  }
]
```

### 4. Read Single Mood (GET)
```
GET /api/moods/:id

Response:
{
  "id": 2,
  "user_id": 1,
  "mood_text": "Feeling overwhelmed with exams",
  "created_at": "2026-02-07T00:44:57.000Z",
  "ai_message": "Remember to pause, breathe, and take things one step at a time."
}
```

### 5. Delete Mood Entry (DELETE) - Extra Credit
```
DELETE /api/moods/:id

Response:
{
  "message": "Mood entry deleted successfully"
}
```

## 🤖 AI Message Generation
The AI service generates personalized responses based on mood keywords:

- **Sad/Depressed**: "It's okay to feel this way. Remember, seeking support is a sign of strength."
- **Anxious/Overwhelmed**: "Remember to pause, breathe, and take things one step at a time."
- **Happy/Joyful**: "That's wonderful! Keep nurturing these positive feelings."
- **Stressed/Exam**: "You've overcome challenges before. Break tasks into smaller steps."
- **Tired/Exhausted**: "Rest is productive too. Make sure to take care of yourself."
- **Default**: "Your feelings matter. Be kind to yourself today."

## ✅ Features Implemented

### Core Requirements
- [x] Express server with CORS and middleware
- [x] MySQL connection pool with async operations
- [x] CRUD endpoints for mood entries
- [x] AI response generation
- [x] Input validation
- [x] Error handling
- [x] Database integration

### Extra Credit Features
- [x] DELETE endpoint for mood entries
- [x] Input validation (empty mood_text rejection)
- [x] AI message generation based on mood keywords
- [x] Comprehensive error handling
- [x] Category field preparation for future enhancement

## 📊 Test Results

All endpoints tested and working:
```
✅ GET / - Health check
✅ GET /api/moods - Read all moods  
✅ POST /api/moods - Create mood
✅ GET /api/moods/:id - Read single mood
✅ DELETE /api/moods/:id - Delete mood
✅ Input validation - Rejects empty mood_text
✅ AI Response Generation - Creates contextual messages
```

## 🔒 Security
- `.env` file is ignored and NOT pushed to GitHub
- `node_modules` is ignored
- Password stored in `.env` (not in code)
- SQL queries use parameterized statements (no injection)

## 📝 How to Run

1. Setup database with `schema.sql`
2. Update `.env` with MySQL credentials
3. Start server: `node server.js`
4. Run tests: `node test-api.js`
5. Access API: `http://localhost:3000`

## 🎓 Learning Outcomes
- RESTful API design
- MySQL async operations with pools
- Node.js middleware
- Error handling patterns
- API testing and validation
