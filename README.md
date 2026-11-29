# Kisan Mitra – voice-first farming assistant (hackathon prototype)

One end-to-end flow: **speak → transcribe → Express API → intent + crop + city → sample mandi data → text + spoken answer.**

## Run
Requires Node 18+. Use **Chrome or Edge** (Web Speech API); microphone works on `localhost` or HTTPS.

    # terminal 1
    cd backend && npm install && npm start      # http://localhost:5000
    # terminal 2
    cd frontend && npm install && npm run dev   # http://localhost:5173

Vite proxies `/api` to the backend. Copy `backend/.env.example` to `.env` if missing.

## API
- `GET /api/health`
- `POST /api/assistant/ask` `{ "question": "...", "language": "hi-IN" }`

## Honest limitations
- **All prices are fictional sample data** (`backend/data/mandiData.js`), labelled as demo in the UI. Swap `services/mandiService.js` for a real source (e.g. Agmarknet) later.
- Disease, weather and scheme answers are predefined general info, not live or verified.
- Answers/UI are fully written in Hindi and English. Other languages set the recognition/voice language, but answers fall back to Hindi (UI shows a note). Recognition and voice support for Marathi, Tamil, etc. depends on the browser and OS.
- Intent detection is keyword-based (`services/intentService.js`); replace `detect()` with an LLM later.
"# Kisan-Mitra" 
