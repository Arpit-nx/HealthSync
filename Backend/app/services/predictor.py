import numpy as np
from sklearn.linear_model import LinearRegression

def predict_next(values):
    """
    Predict next value using linear regression
    values: list of numbers (e.g., heart rate history)
    """
    X = np.array(range(len(values))).reshape(-1, 1)
    y = np.array(values)

    model = LinearRegression()
    model.fit(X, y)

    next_index = np.array([[len(values)]])
    prediction = model.predict(next_index)

    return round(prediction[0], 2)