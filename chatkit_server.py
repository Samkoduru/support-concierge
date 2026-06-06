import os
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/chatkit/session")
async def create_chatkit_session():
    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="OPENAI_API_KEY not set")

    async with httpx.AsyncClient() as client:
        resp = await client.post(
            "https://api.openai.com/v1/chatkit/sessions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "OpenAI-Beta": "chatkit_beta=v1",
                "Content-Type": "application/json"
            },
            json={
                "workflow": { "id": "wf_6a238c16b5308190812f8a358e0efeb507d8dcf1254e6b82" },
                "user": "anonymous_user"
            }
        )
        
        if resp.status_code != 200:
            print("ChatKit Error:", resp.text)
            raise HTTPException(status_code=resp.status_code, detail=resp.text)
            
        data = resp.json()
        return {"client_secret": data.get("client_secret")}
