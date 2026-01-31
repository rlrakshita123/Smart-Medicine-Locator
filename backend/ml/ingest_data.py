import json
import pandas as pd
import faiss
from sentence_transformers import SentenceTransformer
import os

BASE_DIR = os.path.dirname(__file__)
VECTOR_DIR = os.path.join(BASE_DIR, "vector_store")
os.makedirs(VECTOR_DIR, exist_ok=True)

model = SentenceTransformer("all-MiniLM-L6-v2")

documents = []
with open("../data/medicine_knowledge_base.json", "r", encoding="utf-8") as f:
    kb = json.load(f)

for med in kb:
    text = (
        f"Medicine name: {med['name']}. "
        f"Generic name: {med['generic_name']}. "
        f"Category: {med['category']}. "
        f"Composition: {med['composition']}. "
        f"Uses: {med['uses']}. "
        f"Side effects: {med['side_effects']}. "
        f"Warnings: {med['warnings']}. "
        f"Dosage info: {med['dosage_info']}."
    )
    documents.append(text)

med_csv = pd.read_csv("../data/medicines.csv")
for _, row in med_csv.iterrows():
    documents.append(f"Medicine {row.to_dict()}")

comp_csv = pd.read_csv("../data/medicine_compositions_clean.csv")
for _, row in comp_csv.iterrows():
    documents.append(f"Composition info {row.to_dict()}")

embeddings = model.encode(documents, show_progress_bar=True)

dimension = embeddings.shape[1]
index = faiss.IndexFlatL2(dimension)
index.add(embeddings)

faiss.write_index(index, os.path.join(VECTOR_DIR, "index.faiss"))

with open(os.path.join(VECTOR_DIR, "documents.json"), "w", encoding="utf-8") as f:
    json.dump(documents, f, indent=2)

print("Vector store built successfully")
print(f"Total documents indexed: {len(documents)}")
