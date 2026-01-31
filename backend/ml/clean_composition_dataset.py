import pandas as pd
import re

INPUT_FILE = "../data/medicine_compositions.csv"
OUTPUT_FILE = "../data/medicine_compositions_clean.csv"

df = pd.read_csv(INPUT_FILE)

print("Initial rows:", len(df))

df = df[df["Is_discontinued"] == False]
print("After removing discontinued:", len(df))
df = df[[
    "id",
    "name",
    "price(₹)",
    "manufacturer_name",
    "short_composition1",
    "short_composition2"
]]
def merge_composition(row):
    comp1 = str(row["short_composition1"]).strip()
    comp2 = str(row["short_composition2"]).strip()

    if comp2 and comp2.lower() != "nan":
        return f"{comp1} + {comp2}"
    return comp1

df["composition"] = df.apply(merge_composition, axis=1)

def clean_text(text):
    text = text.lower()
    text = re.sub(r"[()]", "", text)          # remove brackets
    text = re.sub(r"\s+", " ", text)          # normalize spaces
    text = re.sub(r"\s?mg", "mg", text)       # normalize mg
    text = text.strip()
    return text

df["composition"] = df["composition"].apply(clean_text)

df["medicine_name"] = df["name"].str.lower().str.strip()

df = df.rename(columns={
    "id": "medicine_id",
    "price(₹)": "price",
    "manufacturer_name": "manufacturer"
})

df = df[[
    "medicine_id",
    "medicine_name",
    "composition",
    "price",
    "manufacturer"
]]

df = df[df["composition"].notna()]
df = df[df["composition"] != ""]

df.to_csv(OUTPUT_FILE, index=False)

print("Clean dataset saved:", OUTPUT_FILE)
print("Final rows:", len(df))
