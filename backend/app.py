from flask import Flask, request, jsonify
from flask_cors import CORS 
import pandas as pd
import numpy as np
import tensorflow as tf
import joblib

app = Flask(__name__)

CORS(app, resources={r"/predict": {"origins": "http://localhost:3000"}})
model = tf.keras.models.load_model("machine_failure_model.h5")
scaler = joblib.load("scaler.pkl")


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json
        print("Received data:", data)

        df = pd.DataFrame([data])

        column_map = {
            "Air_temperature_K": "Air temperature [K]",
            "Process_temperature_K": "Process temperature [K]",
            "Rotational_speed_rpm": "Rotational speed [rpm]",
            "Torque_Nm": "Torque [Nm]",
            "Tool_wear_min": "Tool wear [min]",
        }
        df.rename(columns=column_map, inplace=True)

        df['Type'] = df['Type'].map({'L': 0, 'M': 1, 'H': 2})
        df = df.drop(columns=["UDI", "Product ID"], errors='ignore')

        X_scaled = scaler.transform(df)
        X_scaled = X_scaled.reshape((X_scaled.shape[0], 1, X_scaled.shape[1]))

        prediction = model.predict(X_scaled)
        probability = float(prediction[0][0])  
        result = int(probability > 0.5)

        return jsonify({
            "failure": result,
            "probability": probability
        })

    except Exception as e:
        print("Prediction error:", e)
        return jsonify({"error": str(e)}), 500



if __name__ == "__main__":
    app.run(debug=True)
