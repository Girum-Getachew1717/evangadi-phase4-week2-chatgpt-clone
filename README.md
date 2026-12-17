# ChatGPT Clone

Evangadi Phase 4 Week 2 ChatGPT clone with a React frontend, Express backend, MySQL conversation history, and Gemini replies.

## Setup

1. Create the MySQL database and table from `backend/db/schema.sql`.
2. Copy `backend/.env.example` to `backend/.env` and add your database password and Gemini API key.
3. Install dependencies:

```bash
cd backend && npm install
cd ../frontend && npm install
```

## Run

```bash
cd backend
npm start
```

```bash
cd frontend
npm run dev
```

The backend runs on http://localhost:3888 and the frontend runs on the Vite URL shown in the terminal.
