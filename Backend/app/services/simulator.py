import random
from datetime import datetime, timedelta

def generate_vitals_data(n=10):
    data = []
    base_time = datetime.now()

    for i in range(n):
        data.append({
            "timestamp": (base_time - timedelta(minutes=i)).isoformat(),
            "haemoglobin": random.randint(10, 25),
            "spo2": random.randint(90, 100),
            "blood_sugar": random.randint(50, 130),
            "blood_pressure": random.uniform(150, 60),
            "sodium": random.randint(130, 150)
        })

    return list(reversed(data))