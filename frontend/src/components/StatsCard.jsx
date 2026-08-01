import React from 'react';

const STATS = [
  {
    label: 'Model Accuracy',
    value: '96.75%',
    sub: 'R² Score · 0.9675',
    bar: 96.75
  },
  {
    label: 'Dataset Size',
    value: '10,000',
    sub: 'Training Records',
    bar: 100
  },
  {
    label: 'Algorithm',
    value: 'Rand Forest',
    sub: '300 Estimators · Depth 18',
    bar: null
  },
  {
    label: 'API Status',
    value: 'Live',
    sub: 'FastAPI · uvicorn',
    bar: null,
    live: true
  }
];

export default function StatsCard() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {STATS.map((s, i) => (
        <div key={i}
          style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }}
          className="rounded-xl p-5 relative overflow-hidden group hover:border-[#555a60] transition-all duration-200">

          <p className="text-xs font-semibold uppercase tracking-widest mb-2"
            style={{ color: '#6b7280' }}>{s.label}</p>

          <div className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight" style={{ color: '#f5f6f7' }}>
              {s.value}
            </span>
            {s.live && (
              <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded"
                style={{ background: '#232328', color: '#c0c5ce', border: '1px solid #3a3e44' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#c0c5ce] animate-pulse-slow inline-block"></span>
                Active
              </span>
            )}
          </div>

          <p className="text-xs mt-1" style={{ color: '#555a60' }}>{s.sub}</p>

          {s.bar !== null && (
            <div className="mt-3 h-1 rounded-full" style={{ background: '#232328' }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${s.bar}%`, background: '#555a60' }}
              />
            </div>
          )}

          {/* Subtle top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #555a60, transparent)' }} />
        </div>
      ))}
    </div>
  );
}
