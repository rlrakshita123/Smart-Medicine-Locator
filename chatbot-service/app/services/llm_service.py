import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3"

def get_llm_response(prompt: str) -> str:
    payload = {
        "model": MODEL,
        "prompt": prompt,
        "stream": False
    }

    r = requests.post(OLLAMA_URL, json=payload)
    r.raise_for_status()

    return r.json()["response"]
