from fastapi import FastAPI, HTTPException
from pathlib import Path
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

import joblib
import json
import pandas as pd
import numpy as np

# =====================================
# 2CUPS AI - Demand Prediction API
# =====================================

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "2cups_demand_model.pkl"
FEATURES_PATH = BASE_DIR / "2cups_features.json"

# Load trained model
try:
    model = joblib.load(MODEL_PATH)

    with open(FEATURES_PATH, "r") as file:
        feature_columns = json.load(file)

except Exception as error:
    raise RuntimeError(f"Could not load AI model: {error}")

app = FastAPI(
    title="2CUPS AI Demand Prediction",
    description="AI-powered product demand forecasting",
    version="1.0.0"
)

# Saudi Arabia timezone
SAUDI_TIMEZONE = ZoneInfo("Asia/Riyadh")


@app.get("/")
def home():
    return {
        "project": "2CUPS AI",
        "status": "running",
        "model": "Demand Prediction"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True
    }


@app.get("/predict/tomorrow")
def predict_tomorrow():

    try:
        tomorrow = (
            datetime.now(SAUDI_TIMEZONE).date()
            + timedelta(days=1)
        )

        day_of_week = tomorrow.weekday()
        weekend = 1 if day_of_week in [4, 5] else 0

        products = [
            col.replace("product_", "")
            for col in feature_columns
            if col.startswith("product_")
        ]

        future_data = pd.DataFrame(
            0,
            index=range(len(products)),
            columns=feature_columns
        )

        for index, product in enumerate(products):

            future_data.loc[index, "day_of_week"] = day_of_week
            future_data.loc[index, "weekend"] = weekend
            future_data.loc[index, "day"] = tomorrow.day
            future_data.loc[index, "month"] = tomorrow.month

            product_column = "product_" + product

            if product_column in feature_columns:
                future_data.loc[index, product_column] = 1

        predictions = model.predict(future_data)

        results = []

        for product, prediction in zip(products, predictions):
            results.append({
                "product": product,
                "predicted_quantity": max(
                    0, int(round(float(prediction)))
                )
            })

        results.sort(
            key=lambda item: item["predicted_quantity"],
            reverse=True
        )

        return {
            "date": tomorrow.isoformat(),
            "data_type": "synthetic_training_model",
            "predictions": results
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )