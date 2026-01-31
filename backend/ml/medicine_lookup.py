import json
from pathlib import Path

DATA_PATH = Path(__file__).parent.parent / "data" / "medicine_knowledge_base.json"

with open(DATA_PATH, "r", encoding="utf-8") as f:
    MEDICINES = json.load(f)

def lookup_medicine(name: str):
    name = name.lower().strip()
    for med in MEDICINES:
        if med["name"].lower() == name:
            return med
    return None
