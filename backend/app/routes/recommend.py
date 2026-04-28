# Recommendation routes
from fastapi import APIRouter
from app.utils.file_handler import load_data
from app.utils.disease_map import disease_map
from app.config import VALID_CITIES

router = APIRouter()

@router.get("/recommend/")
def recommend(disease: str, city: str):

    if city.lower() not in VALID_CITIES:
        return {"error": "Invalid city", "allowed": VALID_CITIES}

    data = load_data()
    disease = disease.lower()

    matched = []
    for key, values in disease_map.items():
        if disease in values:
            matched.append(key)

    results = []

    for doc in data:
        if (
            doc["city"].lower() == city.lower() and
            any(d in doc["diseases"] for d in matched)
        ):
            results.append(doc)

    results = sorted(results, key=lambda x: x["rating"], reverse=True)

    return results[:5]