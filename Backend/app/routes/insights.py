from fastapi import APIRouter
from app.services.simulator import generate_vitals_data
from app.services.analyzer import analyze_trend, check_alert

router = APIRouter()

@router.get("/prediction")
def get_prediction():
    data = generate_vitals_data(10)
    trend = analyze_trend(data)
    latest = data[-1]
    alert = check_alert(latest)

    insights = []

    if trend["heart_rate"] == "increasing":
        insights.append("Heart rate is trending upward, possible stress detected.")

    if trend["spo2"] == "decreasing":
        insights.append("Oxygen levels are declining, monitor respiratory health.")

    if alert["status"] == "normal":
        insights.append("Your health condition appears stable.")

    return {
        "trend": trend,
        "insights": insights
    }