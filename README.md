# PLM Enabled Cost Management — AI Manufacturing Cost Predictor

An AI-powered **Product Lifecycle Management (PLM)** dashboard for predicting manufacturing costs using Machine Learning.

## 🏗️ Project Structure

```
MB/
├── backend/
│   ├── generate_dataset.py   # Synthetic dataset generator (10,000 records)
│   ├── dataset.csv           # Generated training data
│   ├── train.py              # Random Forest model training
│   ├── app.py                # FastAPI REST API server
│   ├── model.pkl             # Trained model
│   ├── encoder.pkl           # Label encoders for categorical features
│   └── feature_columns.pkl   # Feature column order
│
└── frontend/
    └── src/
        ├── components/
        │   ├── Navbar.jsx
        │   ├── StatsCard.jsx
        │   ├── PredictionForm.jsx
        │   ├── PredictionCard.jsx
        │   ├── FeatureChart.jsx
        │   ├── PredictionHistory.jsx
        │   ├── WhatIfSlider.jsx
        │   └── MaterialCompare.jsx
        ├── pages/
        │   └── Dashboard.jsx
        └── services/
            └── api.js
```

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-----------|
| ML Model | Random Forest Regressor (scikit-learn) |
| Backend | FastAPI + Uvicorn |
| Frontend | React (Vite) + Tailwind CSS v4 |
| Charts | Recharts |
| HTTP | Axios |

## 🚀 Setup & Run

### Step 1 — Generate Dataset
```bash
cd backend
pip install pandas numpy faker openpyxl scikit-learn joblib fastapi uvicorn
python generate_dataset.py
```

### Step 2 — Train Model
```bash
python train.py
```

### Step 3 — Start Backend
```bash
uvicorn app:app --reload
# → http://127.0.0.1:8000
# → Swagger docs: http://127.0.0.1:8000/docs
```

### Step 4 — Start Frontend
```bash
cd ../frontend
npm install
npm run dev
# → http://localhost:5173
```

## 📊 Model Performance

| Metric | Value |
|--------|-------|
| R² Score | 0.9675 |
| Algorithm | Random Forest (300 trees, depth 18) |
| Training Records | 10,000 |

## 🖥️ Dashboard Features

| Tab | Feature |
|-----|---------|
| **Prediction** | Form → AI cost prediction + Cost Breakdown + PLM Lifecycle + AI Insights |
| **What-If Analysis** | Live sliders for Weight, Machine Time, Production Qty + scenario comparison |
| **Material Compare** | All 7 materials ranked by total estimated cost |
| **Prediction Log** | Session table of all predictions made |
| **Feature Importance** | Random Forest feature weight bar chart |

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/predict` | Predict manufacturing cost |
| GET | `/feature-importance` | Feature importance scores |

## 🎨 Design

Monochrome dark palette: `#0a0a0b` · `#1a1a1d` · `#555a60` · `#c0c5ce` · `#f5f6f7`
