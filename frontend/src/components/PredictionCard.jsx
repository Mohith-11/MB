import React from 'react';

const MATERIAL_COST = { Steel: 250, Aluminum: 450, Plastic: 150, Composite: 700, Titanium: 950, 'Cast Iron': 300, 'Carbon Fiber': 1200 };
const PROCESS_COST = { Casting: 500, Forging: 700, 'CNC Machining': 1200, 'Injection Molding': 600, Stamping: 450, Welding: 550, '3D Printing': 1500 };
const COMPLEXITY_MULT = { Low: 1.00, Medium: 1.10, High: 1.25 };

export default function PredictionCard({ predictedCost, formData }) {
  const matCost = (formData.Weight_kg * (MATERIAL_COST[formData.Material] || 250));
  const macCost = (formData.Machine_Time_hr * (PROCESS_COST[formData.Manufacturing_Process] || 500));
  const labCost = formData.Labor_Hours * 600;
  const defPen = formData.Defect_Rate * formData.Production_Quantity * 1.5;
  const fixedCost = formData.Transportation_Cost + formData.Energy_Cost + formData.Overhead_Cost;
  const rawTotal = (matCost + macCost + labCost + defPen + fixedCost) * (COMPLEXITY_MULT[formData.Design_Complexity] || 1.0);

  const breakdown = [
    { label: 'Material', value: matCost, pct: rawTotal > 0 ? (matCost / rawTotal * 100).toFixed(1) : 0 },
    { label: 'Process', value: macCost, pct: rawTotal > 0 ? (macCost / rawTotal * 100).toFixed(1) : 0 },
    { label: 'Labor', value: labCost, pct: rawTotal > 0 ? (labCost / rawTotal * 100).toFixed(1) : 0 },
    { label: 'Defect Penalty', value: defPen, pct: rawTotal > 0 ? (defPen / rawTotal * 100).toFixed(1) : 0 },
    { label: 'Fixed (T+E+O)', value: fixedCost, pct: rawTotal > 0 ? (fixedCost / rawTotal * 100).toFixed(1) : 0 },
  ];

  // AI suggestions
  const suggestions = [
    {
      ok: !['Titanium', 'Carbon Fiber'].includes(formData.Material),
      good: 'Material selection is cost-optimal.',
      bad: `Switch to Steel or Aluminum — save ₹ ${(MATERIAL_COST[formData.Material] - 250) * formData.Weight_kg} est.`
    },
    {
      ok: formData.Machine_Time_hr <= 5,
      good: 'Machine time is within optimal range.',
      bad: `Cut machine time 15% via toolpath optimization — save ₹ ${Math.round(formData.Machine_Time_hr * 180)}.`
    },
    {
      ok: formData.Defect_Rate <= 2,
      good: 'Defect rate is acceptable.',
      bad: `Defect rate ${formData.Defect_Rate}% exceeds 2% target — costs ₹ ${Math.round(formData.Defect_Rate * formData.Production_Quantity * 1.5)} in penalties.`
    },
    {
      ok: formData.Production_Quantity >= 1000,
      good: 'Production scale generates batch savings.',
      bad: `Scale up to 1000+ units to reduce per-unit overhead.`
    }
  ];

  const lifecycle = ['Design', 'Cost Est.', 'Optimize', 'Mfg.', 'Quality'];

  return (
    <div className="space-y-5">
      {/* Main prediction result */}
      <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }}
        className="rounded-xl p-6 relative overflow-hidden animate-fade-in">
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #555a60, transparent)' }} />

        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#6b7280' }}>
          Estimated Manufacturing Cost
        </p>
        <div className="flex items-end gap-3">
          <span className="text-5xl font-black tracking-tighter" style={{ color: '#f5f6f7' }}>
            {predictedCost != null ? `₹ ${Number(predictedCost).toLocaleString('en-IN')}` : '—'}
          </span>
          <span className="text-sm mb-1" style={{ color: '#555a60' }}>/ unit</span>
        </div>

        <div className="mt-4 pt-4 flex justify-between text-xs" style={{ borderTop: '1px solid #232328' }}>
          <span style={{ color: '#6b7280' }}>Confidence: <strong style={{ color: '#c0c5ce' }}>96.8%</strong></span>
          <span style={{ color: '#6b7280' }}>Model: <strong style={{ color: '#c0c5ce' }}>R² 0.9675</strong></span>
          <span style={{ color: '#6b7280' }}>Complexity: <strong style={{ color: '#c0c5ce' }}>{formData.Design_Complexity}</strong></span>
        </div>
      </div>

      {/* Cost Breakdown bars */}
      <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }} className="rounded-xl p-5">
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#6b7280' }}>
          Cost Breakdown
        </h3>
        <div className="space-y-3">
          {breakdown.map((item, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs mb-1.5">
                <span style={{ color: '#c0c5ce' }}>{item.label}</span>
                <span style={{ color: '#f5f6f7' }} className="font-mono font-bold">
                  ₹ {Math.round(item.value).toLocaleString('en-IN')}
                  <span style={{ color: '#555a60' }}> ({item.pct}%)</span>
                </span>
              </div>
              <div className="h-1.5 rounded-full" style={{ background: '#232328' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${item.pct}%`, background: `hsl(${220 + i * 12}, 20%, ${40 + i * 8}%)` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PLM Lifecycle */}
      <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }} className="rounded-xl p-5">
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#6b7280' }}>
          PLM Integration Stage
        </h3>
        <div className="flex items-center justify-between relative">
          <div className="absolute top-4 left-6 right-6 h-px" style={{ background: '#2a2e33' }} />
          {lifecycle.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center z-10">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition`}
                style={i === 1
                  ? { background: '#555a60', borderColor: '#6b7280', color: '#f5f6f7' }
                  : i < 1
                    ? { background: '#232328', borderColor: '#555a60', color: '#c0c5ce' }
                    : { background: '#0f0f11', borderColor: '#2a2e33', color: '#3a3e44' }
                }>
                {i + 1}
              </div>
              <span className="text-[10px] mt-2 font-medium text-center"
                style={{ color: i === 1 ? '#c0c5ce' : i < 1 ? '#555a60' : '#3a3e44' }}>
                {step}
              </span>
              {i === 1 && (
                <span className="text-[9px] mt-0.5 font-bold"
                  style={{ color: '#6b7280' }}>AI Active</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* AI Optimization Insights */}
      <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }} className="rounded-xl p-5">
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#6b7280' }}>
          AI Optimization Insights
        </h3>
        <div className="space-y-2">
          {suggestions.map((s, i) => (
            <div key={i}
              style={{
                background: '#0f0f11',
                border: `1px solid ${s.ok ? '#2a2e33' : '#3a3e44'}`,
                borderRadius: '8px',
                padding: '10px 12px',
              }}
              className="flex items-start gap-3">
              <span className="mt-0.5 text-lg">{s.ok ? '✓' : '⚠'}</span>
              <p className="text-xs leading-relaxed" style={{ color: s.ok ? '#555a60' : '#c0c5ce' }}>
                {s.ok ? s.good : s.bad}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
