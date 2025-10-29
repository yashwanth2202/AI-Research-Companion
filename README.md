# AI-Powered Smart Research Companion - Ready Project

This repository contains a minimal, ready-to-run demo scaffold (frontend + backend) for the
AI Research Companion described in your uploaded docs. The backend and LLM/search services
are mocked so you can run locally without API keys. Replace the mock services with real
Serper/OpenAI calls when you're ready.

## Quick steps to run locally (step-by-step)

1. Open two terminals.

2. Backend:
   - cd backend
   - copy .env.example .env       (edit if you have real keys / Mongo URI)
   - npm install
   - npm run dev
   - Backend runs on http://localhost:5000

3. Frontend:
   - cd frontend
   - npm install
   - npm start
   - Frontend runs on http://localhost:3000

4. Try it:
   - Open http://localhost:3000
   - Enter a search query and click Search. The frontend will call the backend `/api/search`
     endpoint and display mocked summaries.

## How to replace mocks with real services

- `backend/services/serperService.js` -> call Serper or your preferred search API.
- `backend/services/llmService.js` -> call OpenAI GPT (or Gemini) for summarization & comparison.
- Add embeddings storage (Pinecone, Weaviate) if you want semantic search.

## Deployment
- Frontend -> Vercel (build & env)
- Backend -> Render / Railway (set env vars)
- Database -> MongoDB Atlas

## Files included
- backend/ (Express API + mocks)
- frontend/ (React demo)
