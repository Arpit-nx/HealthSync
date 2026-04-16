from fastapi import APIRouter
from app.services.simulator import generate_vitals_data
from app.services.analyzer import check_alert

router = APIRouter()

@router.get("/latest")
def get_alert():
    latest = generate_vitals_data(1)[0]
    alert = check_alert(latest)

    return {
        "vitals": latest,
        "alert": alert
    }