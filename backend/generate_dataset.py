import random
import numpy as np
import pandas as pd

# Reproducibility
random.seed(42)
np.random.seed(42)

NUM_RECORDS = 10000

# -----------------------------
# Master Data
# -----------------------------

components = [
    "Engine Block", "Gearbox", "Brake Disc", "Suspension Arm",
    "Axle", "Door Panel", "Fuel Tank", "Radiator",
    "Wheel Rim", "Bumper", "Chassis Frame", "Steering Knuckle"
]

materials = {
    "Steel": 250,
    "Aluminum": 450,
    "Plastic": 150,
    "Composite": 700,
    "Titanium": 950,
    "Cast Iron": 300,
    "Carbon Fiber": 1200
}

process_cost = {
    "Casting": 500,
    "Forging": 700,
    "CNC Machining": 1200,
    "Injection Molding": 600,
    "Stamping": 450,
    "Welding": 550,
    "3D Printing": 1500
}

complexity_multiplier = {
    "Low": 1.00,
    "Medium": 1.10,
    "High": 1.25
}

# -----------------------------
# Generate Dataset
# -----------------------------

rows = []

for i in range(NUM_RECORDS):

    component = random.choice(components)

    material = random.choice(list(materials.keys()))

    process = random.choice(list(process_cost.keys()))

    complexity = random.choice(list(complexity_multiplier.keys()))

    weight = round(random.uniform(2, 80), 2)

    machine_time = round(random.uniform(0.5, 10), 2)

    labor_hours = round(random.uniform(0.5, 8), 2)

    supplier_rating = round(random.uniform(3.0, 5.0), 1)

    production_qty = random.randint(100, 5000)

    defect_rate = round(max(0, np.random.normal(2.0, 0.8)), 2)

    transport = random.randint(300, 3000)

    energy = random.randint(200, 2500)

    overhead = random.randint(500, 6000)

    # -----------------------------
    # Cost Calculations
    # -----------------------------

    material_cost = weight * materials[material]

    machine_cost = machine_time * process_cost[process]

    labor_cost = labor_hours * 600

    defect_penalty = defect_rate * production_qty * 1.5

    total_cost = (
        material_cost
        + machine_cost
        + labor_cost
        + transport
        + energy
        + overhead
        + defect_penalty
    )

    total_cost *= complexity_multiplier[complexity]

    # Random noise (±5%)
    noise = np.random.uniform(0.95, 1.05)

    total_cost *= noise

    rows.append({

        "Product_ID": i + 1,

        "Component_Type": component,

        "Material": material,

        "Weight_kg": round(weight,2),

        "Manufacturing_Process": process,

        "Machine_Time_hr": round(machine_time,2),

        "Labor_Hours": round(labor_hours,2),

        "Supplier_Rating": supplier_rating,

        "Production_Quantity": production_qty,

        "Defect_Rate": defect_rate,

        "Transportation_Cost": transport,

        "Energy_Cost": energy,

        "Design_Complexity": complexity,

        "Overhead_Cost": overhead,

        "Total_Manufacturing_Cost": round(total_cost,2)

    })

# -----------------------------
# Save Dataset
# -----------------------------

df = pd.DataFrame(rows)

df.to_csv("dataset.csv", index=False)

print(df.head())

print()

print("Dataset Shape:", df.shape)

print("Dataset saved as dataset.csv")
