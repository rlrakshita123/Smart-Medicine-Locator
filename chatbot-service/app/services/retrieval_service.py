from pathlib import Path

KNOWLEDGE_FILE = Path("app/data/knowledge.txt")

def retrieve_context(user_message: str) -> str:
    if not KNOWLEDGE_FILE.exists():
        return ""

    with open(KNOWLEDGE_FILE, "r", encoding="utf-8") as file:
        knowledge = file.read()

    return knowledge
