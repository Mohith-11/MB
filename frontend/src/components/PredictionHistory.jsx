import React from 'react';

export default function PredictionHistory({ history }) {
  if (!history || history.length === 0) {
    return (
      <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }} className="rounded-xl p-6">
        <h2 className="text-base font-bold mb-2" style={{ color: '#f5f6f7' }}>Prediction Log</h2>
        <p className="text-xs" style={{ color: '#555a60' }}>No predictions yet. Run a prediction to see history.</p>
      </div>
    );
  }

  return (
    <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }} className="rounded-xl p-6">
      <div className="flex items-center justify-between mb-5 pb-4" style={{ borderBottom: '1px solid #232328' }}>
        <div>
          <h2 className="text-base font-bold" style={{ color: '#f5f6f7' }}>Prediction Log</h2>
          <p className="text-xs mt-0.5" style={{ color: '#555a60' }}>Recent cost predictions</p>
        </div>
        <span className="text-xs px-2 py-1 rounded font-mono"
          style={{ background: '#232328', color: '#6b7280', border: '1px solid #3a3e44' }}>
          {history.length} records
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr style={{ borderBottom: '1px solid #232328' }}>
              {['#', 'Component', 'Material', 'Process', 'Complexity', 'Weight', 'Predicted Cost'].map(h => (
                <th key={h} className="text-left pb-3 pr-4 font-semibold uppercase tracking-wider"
                  style={{ color: '#555a60' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {history.slice().reverse().map((row, i) => (
              <tr key={i}
                style={{ borderBottom: '1px solid #1a1a1d' }}
                className="transition-colors hover:bg-[#232328]">
                <td className="py-3 pr-4 font-mono" style={{ color: '#3a3e44' }}>
                  {history.length - i}
                </td>
                <td className="py-3 pr-4" style={{ color: '#c0c5ce' }}>{row.Component_Type}</td>
                <td className="py-3 pr-4" style={{ color: '#c0c5ce' }}>{row.Material}</td>
                <td className="py-3 pr-4" style={{ color: '#9aa0a8' }}>{row.Manufacturing_Process}</td>
                <td className="py-3 pr-4">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold"
                    style={{
                      background: '#232328',
                      color: row.Design_Complexity === 'High' ? '#c0c5ce' : '#6b7280',
                      border: '1px solid #3a3e44'
                    }}>
                    {row.Design_Complexity}
                  </span>
                </td>
                <td className="py-3 pr-4 font-mono" style={{ color: '#9aa0a8' }}>{row.Weight_kg}kg</td>
                <td className="py-3 font-black font-mono" style={{ color: '#f5f6f7' }}>
                  ₹ {Number(row.predicted_cost).toLocaleString('en-IN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
