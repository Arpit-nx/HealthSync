from fastapi import APIRouter
from app.services.simulator import generate_vitals_data
from app.services.predictor import predict_next
from app.services.llm_services import generate_insight

router = APIRouter()

@router.get("/ai-insight")
def ai_insight():
    data = generate_vitals_data(10)
    latest = data[-1]

    hr_values = [d["heart_rate"] for d in data]
    spo2_values = [d["spo2"] for d in data]

    prediction = {
        "heart_rate": predict_next(hr_values),
        "spo2": predict_next(spo2_values)
    }

    try:
        insight = generate_insight(latest, prediction)
    except:
        insight = "Vitals slightly abnormal. Monitor your condition."

    return {
        "current": latest,
        "prediction": prediction,
        "ai_insight": insight
    }