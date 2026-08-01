import React from 'react';

const MATERIAL_COST = { Steel: 250, Aluminum: 450, Plastic: 150, Composite: 700, Titanium: 950, 'Cast Iron': 300, 'Carbon Fiber': 1200 };
const PROCESS_COST = { Casting: 500, Forging: 700, 'CNC Machining': 1200, 'Injection Molding': 600, Stamping: 450, Welding: 550, '3D Printing': 1500 };
const COMPLEXITY_MULT = { Low: 1.00, Medium: 1.10, High: 1.25 };

const ALL_MATERIALS = Object.keys(MATERIAL_COST);

function estimateForMaterial(formData, mat) {
  const matC = formData.Weight_kg * MATERIAL_COST[mat];
  const macC = formData.Machine_Time_hr * (PROCESS_COST[formData.Manufacturing_Process] || 500);
  const labC = formData.Labor_Hours * 600;
  const defC = formData.Defect_Rate * formData.Production_Quantity * 1.5;
  const fixC = formData.Transportation_Cost + formData.Energy_Cost + formData.Overhead_Cost;
  return (matC + macC + labC + defC + fixC) * (COMPLEXITY_MULT[formData.Design_Complexity] || 1.0);
}

export default function MaterialCompare({ formData }) {
  const rows = ALL_MATERIALS.map(mat => ({
    material: mat,
    matCostPerKg: MATERIAL_COST[mat],
    totalCost: estimateForMaterial(formData, mat),
    isCurrent: mat === formData.Material
  })).sort((a, b) => a.totalCost - b.totalCost);

  const minCost = rows[0].totalCost;
  const maxCost = rows[rows.length - 1].totalCost;
  const currentCost = estimateForMaterial(formData, formData.Material);

  return (
    <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }} className="rounded-xl p-6">
      <div className="flex items-center justify-between mb-5 pb-4" style={{ borderBottom: '1px solid #232328' }}>
        <div>
          <h2 className="text-base font-bold" style={{ color: '#f5f6f7' }}>Material Cost Comparison</h2>
          <p className="text-xs mt-0.5" style={{ color: '#555a60' }}>
            All materials ranked by estimated total cost for current configuration
          </p>
        </div>
        <span className="text-xs px-2 py-1 rounded font-bold"
          style={{ background: '#232328', color: '#c0c5ce', border: '1px solid #3a3e44' }}>
          {formData.Weight_kg} kg · {formData.Design_Complexity}
        </span>
      </div>

      <div className="space-y-2">
        {rows.map((r, i) => {
          const barPct = ((r.totalCost - minCost) / (maxCost - minCost + 1)) * 100;
          const savings = currentCost - r.totalCost;

          return (
            <div key={r.material}
              style={{
                background: r.isCurrent ? '#232328' : '#0f0f11',
                border: `1px solid ${r.isCurrent ? '#555a60' : '#1a1a1d'}`,
                borderRadius: 8,
                padding: '10px 14px',
                transition: 'border-color 0.2s'
              }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {/* Rank */}
                  <span className="text-xs font-black font-mono w-5 text-center"
                    style={{ color: i === 0 ? '#c0c5ce' : '#3a3e44' }}>
                    {i + 1}
                  </span>
                  <span className="text-sm font-semibold" style={{ color: r.isCurrent ? '#f5f6f7' : '#9aa0a8' }}>
                    {r.material}
                  </span>
                  {r.isCurrent && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded font-bold"
                      style={{ background: '#555a60', color: '#f5f6f7' }}>
                      CURRENT
                    </span>
                  )}
                  {i === 0 && !r.isCurrent && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded font-bold"
                      style={{ background: '#232328', color: '#c0c5ce', border: '1px solid #3a3e44' }}>
                      CHEAPEST
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-sm font-black font-mono" style={{ color: r.isCurrent ? '#f5f6f7' : '#c0c5ce' }}>
                    ₹ {Math.round(r.totalCost).toLocaleString('en-IN')}
                  </span>
                  {savings > 0 && !r.isCurrent && (
                    <p className="text-[10px] font-mono" style={{ color: '#555a60' }}>
                      save ₹{Math.round(savings).toLocaleString('en-IN')}
                    </p>
                  )}
                </div>
              </div>
              <div className="h-1 rounded-full" style={{ background: '#1a1a1d' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(4, barPct)}%`,
                    background: r.isCurrent ? '#555a60' : '#2a2e33'
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
