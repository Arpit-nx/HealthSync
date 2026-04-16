def check_alert(vital):
    hr = vital["heart_rate"]
    spo2 = vital["spo2"]

    if hr > 100:
        return {"status": "warning", "message": "High heart rate detected"}
    if spo2 < 95:
        return {"status": "critical", "message": "Low oxygen level detected"}

    return {"status": "normal", "message": "Vitals are normal"}


def analyze_trend(data):
    hr_values = [d["heart_rate"] for d in data]
    spo2_values = [d["spo2"] for d in data]

    trend = {}

    if hr_values[-1] > hr_values[0]:
        trend["heart_rate"] = "increasing"
    else:
        trend["heart_rate"] = "stable"

    if spo2_values[-1] < spo2_values[0]:
        trend["spo2"] = "decreasing"
    else:
        trend["spo2"] = "stable"

    return trend