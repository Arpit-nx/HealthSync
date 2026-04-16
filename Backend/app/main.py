from app.routes import alerts, vitals, insights
from fastapi import FastAPI

app = FastAPI(title="HealthSync+ API")

app.include_router(vitals.router, prefix="/vitals")
app.include_router(alerts.router, prefix="/alerts")
app.include_router(insights.router, prefix="/insights")

@app.get("/")
def home():
    return {"message": "HealthSync+ backend running 🚀"}