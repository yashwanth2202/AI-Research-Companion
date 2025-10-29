# Backend - AI Research Companion (Mock)

## Setup
1. Copy `.env.example` to `.env` and set your MONGODB_URI, API keys.
2. Install dependencies: `npm install`
3. Run: `npm run dev` (requires nodemon) or `npm start`

## Notes
- `services/serperService.js` and `services/llmService.js` are mocked.
  Replace their internals with real API calls to Serper/OpenAI/Gemini.
