# Support Concierge 🤖📞💬

A comprehensive AI Support Concierge showcasing both real-time voice and text-based interactions powered by OpenAI's latest APIs.

This repository features two primary integration patterns for building next-generation support bots:
1. **Real-time AI Voice Support** using the WebRTC Realtime API
2. **Text-based SaaS Dashboard Chat** using the ChatKit React bindings and Agent Builder

## 🚀 Features

### 1. Voice Concierge (WebRTC)
- **Low Latency Speech-to-Speech:** Provides a real-time conversational interface over standard WebRTC connections.
- **Ephemeral Sessions:** Uses a Node.js/Express server to securely fetch short-lived ephemeral tokens via the `POST /v1/realtime/sessions` endpoint.
- **Native Browser Audio:** Streams audio perfectly without the need to bundle complex audio-processing dependencies.

### 2. ChatKit Dashboard (React + FastAPI)
- **Premium UI:** A fully styled, responsive SaaS application dashboard using Vite, React, and Tailwind CSS v4.
- **Support Chatbot:** Seamlessly embeds the Agent Builder workflow using OpenAI's `@openai/chatkit-react` UI bindings.
- **Secure Sessions:** Utilizes a lightweight Python FastAPI backend to broker `client_secret` tokens directly from the `/v1/chatkit/sessions` API, ensuring your `OPENAI_API_KEY` is never exposed to the frontend.

### 3. Eval & Validation Scripts
- Contains datasets (`tickets.jsonl`) and Python grader scripts used to establish automated Evals for continuous prompt optimization and workflow grading.

## 🛠️ Tech Stack

**Frontend**
- React 19
- Vite 6
- Tailwind CSS v4
- Standard WebRTC API

**Backend**
- Python 3.14 (FastAPI, httpx)
- Node.js (Express)

## 🏃‍♂️ Getting Started

### Prerequisites
You will need your OpenAI API key. Create a `.env` file in the root directory:
```env
OPENAI_API_KEY=sk-proj-...your-key...
```

### Running the ChatKit App (Text)
The text concierge runs across two services (FastAPI Backend + Vite Frontend).

1. **Start the backend** (Terminal 1)
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn chatkit_server:app --port 8000
```

2. **Start the frontend** (Terminal 2)
```bash
cd chatkit-app
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### Running the Voice App (WebRTC)
1. **Start the server**
```bash
npm install
npm start
```
Open `http://localhost:3000` in your browser and click "Start Call" to talk to the AI.
