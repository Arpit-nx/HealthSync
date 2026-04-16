import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

def generate_insight(vitals, prediction=None):
    prompt = f"""
You are a medical assistant AI.

Analyze the following patient vitals and give a simple explanation:

Current Vitals:
Heart Rate: {vitals['heart_rate']} bpm
SpO2: {vitals['spo2']}%
Temperature: {vitals['temperature']} °C

Predicted:
Heart Rate: {prediction['heart_rate'] if prediction else 'N/A'}
SpO2: {prediction['spo2'] if prediction else 'N/A'}

Instructions:
- Explain in simple language
- Mention if condition is normal, warning, or critical
- Suggest basic action (rest, monitor, consult doctor)
- Keep response under 3 sentences
"""

    response = requests.post(OLLAMA_URL, json={
        "model": "mistral",
        "prompt": prompt,
        "stream": False
    })

    return response.json()["response"]