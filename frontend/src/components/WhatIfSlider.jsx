import React from 'react';

const MATERIAL_COST = { Steel: 250, Aluminum: 450, Plastic: 150, Composite: 700, Titanium: 950, 'Cast Iron': 300, 'Carbon Fiber': 1200 };
const PROCESS_COST = { Casting: 500, Forging: 700, 'CNC Machining': 1200, 'Injection Molding': 600, Stamping: 450, Welding: 550, '3D Printing': 1500 };
const COMPLEXITY_MULT = { Low: 1.00, Medium: 1.10, High: 1.25 };

function estimateCost(formData) {
  const mat = (formData.Weight_kg || 20) * (MATERIAL_COST[formData.Material] || 250);
  const mac = (formData.Machine_Time_hr || 5) * (PROCESS_COST[formData.Manufacturing_Process] || 500);
  const lab = (formData.Labor_Hours || 3) * 600;
  const def = (formData.Defect_Rate || 2) * (formData.Production_Quantity || 1000) * 1.5;
  const fix = (formData.Transportation_Cost || 1000) + (formData.Energy_Cost || 800) + (formData.Overhead_Cost || 2000);
  return (mat + mac + lab + def + fix) * (COMPLEXITY_MULT[formData.Design_Complexity] || 1.0);
}

export default function WhatIfSlider({ formData, onChange }) {
  const baseCost = estimateCost(formData);

  // Simulate alt weight
  const altWeight = formData.Weight_kg;
  const altCost5 = estimateCost({ ...formData, Weight_kg: altWeight * 0.85 });
  const altCost10 = estimateCost({ ...formData, Weight_kg: altWeight * 0.90 });

  const scenarios = [
    {
      label: 'Current Setup',
      cost: baseCost,
      tag: 'Baseline'
    },
    {
      label: `-10% Weight (${(altWeight * 0.90).toFixed(1)} kg)`,
      cost: altCost10,
      tag: 'Optimized'
    },
    {
      label: `-15% Weight (${(altWeight * 0.85).toFixed(1)} kg)`,
      cost: altCost5,
      tag: 'Aggressive'
    }
  ];

  return (
    <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }} className="rounded-xl p-6">
      <div className="mb-5 pb-4" style={{ borderBottom: '1px solid #232328' }}>
        <h2 className="text-base font-bold" style={{ color: '#f5f6f7' }}>What-If Sensitivity Analysis</h2>
        <p className="text-xs mt-0.5" style={{ color: '#555a60' }}>
          Adjust component weight and observe impact on manufacturing cost
        </p>
      </div>

      {/* Weight Slider */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#6b7280' }}>
            Component Weight
          </span>
          <span className="font-black font-mono text-lg" style={{ color: '#f5f6f7' }}>
            {formData.Weight_kg} <span className="text-sm font-normal" style={{ color: '#555a60' }}>kg</span>
          </span>
        </div>
        <input
          type="range" min="2" max="80" step="0.5"
          value={formData.Weight_kg}
          onChange={e => onChange({ target: { name: 'Weight_kg', value: e.target.value } })}
          className="w-full"
        />
        <div className="flex justify-between text-[10px] mt-2 font-mono" style={{ color: '#3a3e44' }}>
          <span>2 kg</span><span>40 kg</span><span>80 kg</span>
        </div>
      </div>

      {/* Machine Time Slider */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#6b7280' }}>
            Machine Time
          </span>
          <span className="font-black font-mono text-lg" style={{ color: '#f5f6f7' }}>
            {formData.Machine_Time_hr} <span className="text-sm font-normal" style={{ color: '#555a60' }}>hr</span>
          </span>
        </div>
        <input
          type="range" min="0.5" max="10" step="0.5"
          value={formData.Machine_Time_hr}
          onChange={e => onChange({ target: { name: 'Machine_Time_hr', value: e.target.value } })}
          className="w-full"
        />
        <div className="flex justify-between text-[10px] mt-2 font-mono" style={{ color: '#3a3e44' }}>
          <span>0.5 hr</span><span>5 hr</span><span>10 hr</span>
        </div>
      </div>

      {/* Production Qty Slider */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#6b7280' }}>
            Production Quantity
          </span>
          <span className="font-black font-mono text-lg" style={{ color: '#f5f6f7' }}>
            {Number(formData.Production_Quantity).toLocaleString()}
            <span className="text-sm font-normal" style={{ color: '#555a60' }}> units</span>
          </span>
        </div>
        <input
          type="range" min="100" max="5000" step="50"
          value={formData.Production_Quantity}
          onChange={e => onChange({ target: { name: 'Production_Quantity', value: e.target.value } })}
          className="w-full"
        />
        <div className="flex justify-between text-[10px] mt-2 font-mono" style={{ color: '#3a3e44' }}>
          <span>100</span><span>2,500</span><span>5,000</span>
        </div>
      </div>

      {/* Scenario Comparison */}
      <div style={{ borderTop: '1px solid #232328' }} className="pt-5">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#6b7280' }}>
          Weight Reduction Scenarios
        </p>
        <div className="space-y-2">
          {scenarios.map((sc, i) => {
            const savings = baseCost - sc.cost;
            const maxCost = Math.max(...scenarios.map(s => s.cost));
            return (
              <div key={i}
                style={{
                  background: i === 0 ? '#0f0f11' : '#232328',
                  border: `1px solid ${i === 0 ? '#2a2e33' : '#3a3e44'}`,
                  borderRadius: 8,
                  padding: '10px 14px'
                }}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded font-bold"
                      style={{ background: '#1a1a1d', color: i === 0 ? '#555a60' : '#c0c5ce', border: '1px solid #2a2e33' }}>
                      {sc.tag}
                    </span>
                    <span className="text-xs" style={{ color: '#9aa0a8' }}>{sc.label}</span>
                  </div>
                  <span className="text-sm font-black font-mono" style={{ color: i === 0 ? '#c0c5ce' : '#f5f6f7' }}>
                    ₹ {Math.round(sc.cost).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="h-1 rounded-full" style={{ background: '#1a1a1d' }}>
                  <div className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${(sc.cost / maxCost) * 100}%`, background: i === 0 ? '#3a3e44' : '#555a60' }} />
                </div>
                {savings > 0 && (
                  <p className="text-[10px] mt-1.5" style={{ color: '#555a60' }}>
                    Save ₹ {Math.round(savings).toLocaleString('en-IN')} vs baseline
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
