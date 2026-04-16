from fastapi import APIRouter
from app.services.simulator import generate_vitals_data

router = APIRouter()

@router.get("/history")
def get_vitals_history():
    data = generate_vitals_data(10)

    return {
        "graph_data": data
    }