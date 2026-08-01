from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import joblib

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="PLM Cost Prediction API",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Load Model
# -----------------------------

model = joblib.load("model.pkl")
encoders = joblib.load("encoder.pkl")
feature_columns = joblib.load("feature_columns.pkl")


# -----------------------------
# Input Schema
# -----------------------------

class ProductInput(BaseModel):

    Component_Type: str
    Material: str
    Weight_kg: float
    Manufacturing_Process: str
    Machine_Time_hr: float
    Labor_Hours: float
    Supplier_Rating: float
    Production_Quantity: int
    Defect_Rate: float
    Transportation_Cost: float
    Energy_Cost: float
    Design_Complexity: str
    Overhead_Cost: float


# -----------------------------
# Health Check
# -----------------------------

@app.get("/")
def home():

    return {
        "message": "PLM Cost Prediction API Running"
    }


# -----------------------------
# Prediction Endpoint
# -----------------------------

@app.post("/predict")
def predict(data: ProductInput):

    df = pd.DataFrame([data.model_dump() if hasattr(data, 'model_dump') else data.dict()])

    categorical = [
        "Component_Type",
        "Material",
        "Manufacturing_Process",
        "Design_Complexity"
    ]

    for col in categorical:

        df[col] = encoders[col].transform(df[col])

    df = df[feature_columns]

    prediction = model.predict(df)[0]

    return {

        "predicted_cost": round(float(prediction),2)

    }


# -----------------------------
# Feature Importance
# -----------------------------

@app.get("/feature-importance")
def feature_importance():

    importance = model.feature_importances_

    result = []

    for feature, score in zip(feature_columns, importance):

        result.append({

            "feature": feature,

            "importance": round(float(score),4)

        })

    result.sort(key=lambda x: x["importance"], reverse=True)

    return result
