from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from recommend_alternatives import MedicineRecommender

app = FastAPI(
    title="Medicine Alternative Recommendation API",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

recommender = MedicineRecommender()


class MedicineRequest(BaseModel):
    medicine_name: str


@app.post("/recommend/alternatives")
def recommend_alternatives(request: MedicineRequest):
    result = recommender.recommend(request.medicine_name)

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Medicine not found in dataset"
        )

    return result
