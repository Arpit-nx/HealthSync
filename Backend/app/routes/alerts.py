from fastapi import APIRouter
from app.services.simulator import generate_vitals_data
from app.services.predictor import predict_next

router = APIRouter()

def predict_disease(v):
    diseases = []

    # 🔹 Diabetes
    if v["blood_sugar"] > 130 and v["blood_pressure"] < 130:
        diseases.append("High chance of Diabetes")

    # 🔹 Hypertension
    if v["blood_pressure"] > 140:
        diseases.append("Possible Hypertension")

    # 🔹 Anemia
    if v["haemoglobin"] < 12:
        diseases.append("Possible Anemia")

    # 🔹 Hypoxia
    if v["spo2"] < 95:
        diseases.append("Low Oxygen Level (Hypoxia)")

    # 🔹 Electrolyte Imbalance
    if v["sodium"] > 145 or v["sodium"] < 135:
        diseases.append("Electrolyte Imbalance")

    # 🔹 Combined Risk (important ⭐)
    if v["blood_sugar"] > 130 and v["blood_pressure"] > 140:
        diseases.append("Risk of Cardiovascular Disease")

    if not diseases:
        diseases.append("No major disease risk detected")

    return diseases

@router.get("/latest")
def get_alert():
    data = generate_vitals_data(10)  # get history

    spo2_values = [d["spo2"] for d in data]
    blood_sugar_values = [d["blood_sugar"] for d in data]
    haemoglobin_values = [d["haemoglobin"] for d in data]
    blood_pressure_values = [d["blood_pressure"] for d in data]
    sodium_values = [d["sodium"] for d in data]

    predicted_blood_sugar = predict_next(blood_sugar_values)
    predicted_spo2 = predict_next(spo2_values)
    predicted_haemoglobin = predict_next(haemoglobin_values)
    predicted_blood_pressure = predict_next(blood_pressure_values)
    predicted_sodium = predict_next(sodium_values)

    values = {
        "blood_sugar": predicted_blood_sugar,
        "haemoglobin": predicted_haemoglobin,
        "blood_pressure": predicted_blood_pressure,
        "spo2": predicted_spo2,
        "sodium": predicted_sodium
    }

    diseases = predict_disease(values)

    status = "normal"

    if any([
        predicted_spo2 < 90,
        predicted_blood_pressure > 160,
        predicted_blood_sugar > 200
    ]):
        status = "critical"
    elif any([
        predicted_spo2 < 95,
        predicted_blood_pressure > 140,
        predicted_blood_sugar > 130
    ]):
        status = "warning"
    
    return {
        "prediction": values,
        "alert": {
            "status": status,
            "diseases": diseases
        }
    }