import random
from datetime import datetime, timedelta

def generate_vitals_data(n=10):
    data = []
    base_time = datetime.now()

    for i in range(n):
        data.append({
            "timestamp": (base_time - timedelta(minutes=i)).isoformat(),
            "heart_rate": random.randint(70, 110),
            "spo2": random.randint(90, 100),
            "temperature": round(random.uniform(36.5, 38.5), 1)
        })

    return list(reversed(data))