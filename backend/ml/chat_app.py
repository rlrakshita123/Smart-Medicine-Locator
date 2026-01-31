from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import subprocess
import json

from recommend_alternatives import MedicineRecommender
from medicine_lookup import lookup_medicine

app = FastAPI(title="Chatbot Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

recommender = MedicineRecommender()


class ChatRequest(BaseModel):
    message: str


def detect_intent(message: str) -> str:
    msg = message.lower()

    if any(k in msg for k in ["side effect", "adverse", "reaction"]):
        return "side_effects"
    if any(k in msg for k in ["dose", "dosage", "how much", "how often"]):
        return "dosage_info"
    if any(k in msg for k in ["use", "used for", "purpose"]):
        return "uses"
    if any(k in msg for k in ["warning", "safe", "pregnancy", "liver"]):
        return "warnings"
    if any(k in msg for k in ["composition", "contains", "ingredient"]):
        return "composition"

    return "general"


def call_ollama(prompt: str) -> str:
    result = subprocess.run(
        ["ollama", "run", "llama3"],
        input=prompt,
        text=True,
        capture_output=True
    )
    return result.stdout.strip()


@app.post("/chat/message")
def chat_message(req: ChatRequest):
    intent = detect_intent(req.message)

    med = lookup_medicine(req.message)

    if med:
        if intent != "general" and intent in med:
            context = json.dumps(
                {intent: med[intent]}, indent=2
            )
        else:
            context = json.dumps(med, indent=2)
    else:
        docs = recommender.recommend(req.message)

        if not docs:
            context = "No relevant medicine data found."
        else:
            context = "\n".join(
                json.dumps(d, indent=2) for d in docs
            )

    prompt = f"""
You are a medical assistant.
Answer ONLY using the data below.
Do NOT add information not present in the data.

DATA:
{context}

QUESTION:
{req.message}
"""

    reply = call_ollama(prompt)
    return {"reply": reply}

