import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestRegressor

from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

# ----------------------------
# Load Dataset
# ----------------------------

df = pd.read_csv("dataset.csv")

# Remove Product ID
df = df.drop(columns=["Product_ID"])

# ----------------------------
# Features & Target
# ----------------------------

target = "Total_Manufacturing_Cost"

X = df.drop(columns=[target])

y = df[target]

# ----------------------------
# Encode Categorical Features
# ----------------------------

encoders = {}

categorical_columns = [
    "Component_Type",
    "Material",
    "Manufacturing_Process",
    "Design_Complexity"
]

for col in categorical_columns:
    le = LabelEncoder()
    X[col] = le.fit_transform(X[col])

    encoders[col] = le

# ----------------------------
# Train Test Split
# ----------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# ----------------------------
# Train Random Forest
# ----------------------------

model = RandomForestRegressor(
    n_estimators=300,
    max_depth=18,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)

# ----------------------------
# Prediction
# ----------------------------

pred = model.predict(X_test)

# ----------------------------
# Metrics
# ----------------------------

mae = mean_absolute_error(y_test, pred)

from sklearn.metrics import root_mean_squared_error

rmse = root_mean_squared_error(y_test, pred)

r2 = r2_score(y_test, pred)

print("=" * 50)

print(f"R² Score : {r2:.4f}")
print(f"MAE      : Rs. {mae:.2f}")
print(f"RMSE     : Rs. {rmse:.2f}")

print("=" * 50)

# ----------------------------
# Save Model
# ----------------------------

joblib.dump(model, "model.pkl")
joblib.dump(encoders, "encoder.pkl")
joblib.dump(list(X.columns), "feature_columns.pkl")

print("\nModel Saved Successfully!")
