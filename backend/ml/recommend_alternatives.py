import pandas as pd


DATA_PATH = "../data/medicine_compositions_clean.csv"

BRAND_TO_SALT = {
    "dolo": "paracetamol",
    "crocin": "paracetamol",
    "calpol": "paracetamol",
    "combiflam": "ibuprofen + paracetamol",
    "brufen": "ibuprofen",
    "voveran": "diclofenac",
}

COMMON_SALTS = [
    "paracetamol",
    "azithromycin",
    "amoxicillin",
    "ibuprofen",
    "diclofenac",
    "cetirizine",
    "levocetirizine"
]


class MedicineRecommender:
    def __init__(self):
        self.df = pd.read_csv(DATA_PATH)

        # Normalize text
        self.df["medicine_name"] = self.df["medicine_name"].str.lower()
        self.df["composition"] = self.df["composition"].str.lower()

    def detect_input_type(self, input_medicine: str):
        input_lower = input_medicine.lower().strip()

        # Brand detection
        if input_lower in BRAND_TO_SALT:
            return "brand", BRAND_TO_SALT[input_lower]

        # Salt detection
        for salt in COMMON_SALTS:
            if salt in input_lower:
                return "salt", salt

        return "salt", input_lower

    def recommend(self, medicine_name: str, top_n: int = 5):
        input_type, resolved_salt = self.detect_input_type(medicine_name)

        matches = self.df[
            self.df["composition"].str.contains(resolved_salt, na=False)
        ]

        if matches.empty:
            return None

        recommendations = (
            matches
            .drop_duplicates(subset=["medicine_name"])
            .head(top_n)
        )

        return {
            "input_type": input_type,
            "input": medicine_name,
            "resolved_salt": resolved_salt,
            "alternatives": recommendations[[
                "medicine_name",
                "composition",
                "price",
                "manufacturer"
            ]].to_dict(orient="records")
        }
