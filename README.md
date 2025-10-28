
# AkshayGPT (Fullstack)
Ready-to-upload fullstack ChatGPT-like clone (Vite + React frontend, Express backend).

## Steps to run locally
1. Install dependencies for both frontend and backend:
   ```bash
   npm run install-all
   ```

2. Create a `.env` file in `backend/` with your OpenAI API key:
   ```env
   OPENAI_API_KEY=sk-................................
   PORT=5000
   ```

3. Run both server and frontend (development):
   ```bash
   npm run dev
   ```

4. Open frontend dev URL shown by Vite (usually http://localhost:5173).

## Deploy
- Deploy backend to Render/Railway/Heroku and frontend to Vercel/Netlify.
- When deploying, add `OPENAI_API_KEY` as a secret in the backend service settings.

## Project structure
```
/frontend  -> Vite + React app
/backend   -> Express API server (proxy to OpenAI)
```
