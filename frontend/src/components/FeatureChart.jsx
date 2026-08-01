import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const GREY_SHADES = ['#f5f6f7', '#c0c5ce', '#9aa0a8', '#7a8088', '#555a60', '#3a3e44', '#2a2e33'];

export default function FeatureChart({ features }) {
  const data = (features || []).map(f => ({
    name: f.feature.replace(/_/g, ' ').replace('hr', '(hr)').replace('kg', '(kg)'),
    value: f.importance
  }));

  return (
    <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }} className="rounded-xl p-6">
      <div className="flex items-center justify-between mb-6 pb-4"
        style={{ borderBottom: '1px solid #232328' }}>
        <div>
          <h2 className="text-base font-bold" style={{ color: '#f5f6f7' }}>
            Feature Importance Analysis
          </h2>
          <p className="text-xs mt-0.5" style={{ color: '#555a60' }}>
            Random Forest model — feature weight contribution
          </p>
        </div>
        <div style={{ background: '#232328', border: '1px solid #3a3e44', color: '#6b7280', fontSize: 11 }}
          className="px-3 py-1 rounded-lg font-mono">
          n_estimators = 300
        </div>
      </div>

      <div className="h-64 w-full">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 4, right: 20, left: 20, bottom: 4 }}>
              <XAxis
                type="number"
                stroke="#2a2e33"
                tick={{ fill: '#6b7280', fontSize: 10 }}
                tickFormatter={v => `${(v * 100).toFixed(0)}%`}
              />
              <YAxis
                type="category"
                dataKey="name"
                stroke="#2a2e33"
                tick={{ fill: '#9aa0a8', fontSize: 11 }}
                width={120}
              />
              <Tooltip
                cursor={{ fill: 'rgba(85,90,96,0.1)' }}
                contentStyle={{
                  background: '#0f0f11',
                  border: '1px solid #2a2e33',
                  borderRadius: 8,
                  color: '#f5f6f7',
                  fontSize: 12
                }}
                formatter={v => [`${(v * 100).toFixed(2)}%`, 'Importance']}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {data.map((_, i) => (
                  <Cell key={i} fill={GREY_SHADES[Math.min(i, GREY_SHADES.length - 1)]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-2">
              <div className="shimmer w-64 h-4 rounded mx-auto" />
              <div className="shimmer w-48 h-4 rounded mx-auto" />
              <div className="shimmer w-56 h-4 rounded mx-auto" />
              <p className="text-xs mt-4" style={{ color: '#555a60' }}>Loading feature importance...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
