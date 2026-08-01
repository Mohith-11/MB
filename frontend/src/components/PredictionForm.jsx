import React from 'react';
import { FaSync } from 'react-icons/fa';

const OPTIONS = {
  Component_Type: [
    "Engine Block", "Gearbox", "Brake Disc", "Suspension Arm",
    "Axle", "Door Panel", "Fuel Tank", "Radiator",
    "Wheel Rim", "Bumper", "Chassis Frame", "Steering Knuckle"
  ],
  Material: [
    "Steel", "Aluminum", "Plastic", "Composite",
    "Titanium", "Cast Iron", "Carbon Fiber"
  ],
  Manufacturing_Process: [
    "Casting", "Forging", "CNC Machining", "Injection Molding",
    "Stamping", "Welding", "3D Printing"
  ],
  Design_Complexity: ["Low", "Medium", "High"]
};

const inputCls = `w-full rounded-lg px-3 py-2 text-sm outline-none transition-all duration-200`;
const inputStyle = {
  background: '#0f0f11',
  border: '1px solid #3a3e44',
  color: '#f5f6f7',
};

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
        style={{ color: '#6b7280' }}>{label}</label>
      {children}
    </div>
  );
}

export default function PredictionForm({ formData, onChange, onSubmit, loading }) {
  return (
    <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }} className="rounded-xl p-6">
      <div className="flex items-center justify-between mb-6 pb-4"
        style={{ borderBottom: '1px solid #2a2e33' }}>
        <div>
          <h2 className="text-base font-bold" style={{ color: '#f5f6f7' }}>
            Component Parameters
          </h2>
          <p className="text-xs mt-0.5" style={{ color: '#555a60' }}>
            Define design & manufacturing attributes for cost prediction
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        {/* Categorical dropdowns */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { name: 'Component_Type', label: 'Component Type' },
            { name: 'Material', label: 'Material' },
            { name: 'Manufacturing_Process', label: 'Manufacturing Process' },
            { name: 'Design_Complexity', label: 'Design Complexity' },
          ].map(({ name, label }) => (
            <Field key={name} label={label}>
              <select
                name={name}
                value={formData[name]}
                onChange={onChange}
                className={inputCls}
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = '#555a60')}
                onBlur={e => (e.target.style.borderColor = '#3a3e44')}
              >
                {OPTIONS[name].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </Field>
          ))}
        </div>

        {/* Numeric fields - divider */}
        <div className="pt-2" style={{ borderTop: '1px solid #232328' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: '#6b7280' }}>Quantitative Parameters</p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: 'Weight_kg', label: 'Weight (kg)', step: '0.1' },
              { name: 'Machine_Time_hr', label: 'Machine Time (hr)', step: '0.1' },
              { name: 'Labor_Hours', label: 'Labor Hours', step: '0.1' },
              { name: 'Production_Quantity', label: 'Production Qty', step: '1' },
              { name: 'Supplier_Rating', label: 'Supplier Rating', step: '0.1' },
              { name: 'Defect_Rate', label: 'Defect Rate (%)', step: '0.1' },
            ].map(({ name, label, step }) => (
              <Field key={name} label={label}>
                <input
                  type="number"
                  step={step}
                  name={name}
                  value={formData[name]}
                  onChange={onChange}
                  className={inputCls}
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = '#555a60')}
                  onBlur={e => (e.target.style.borderColor = '#3a3e44')}
                />
              </Field>
            ))}
          </div>
        </div>

        {/* Cost fields */}
        <div className="pt-2" style={{ borderTop: '1px solid #232328' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: '#6b7280' }}>Cost Drivers (₹)</p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: 'Transportation_Cost', label: 'Transport' },
              { name: 'Energy_Cost', label: 'Energy' },
              { name: 'Overhead_Cost', label: 'Overhead' },
            ].map(({ name, label }) => (
              <Field key={name} label={label}>
                <input
                  type="number"
                  name={name}
                  value={formData[name]}
                  onChange={onChange}
                  className={inputCls}
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = '#555a60')}
                  onBlur={e => (e.target.style.borderColor = '#3a3e44')}
                />
              </Field>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary flex items-center justify-center gap-2 mt-4"
          style={{
            background: loading ? '#232328' : '#555a60',
            border: '1px solid #6b7280',
            color: '#f5f6f7',
            width: '100%',
            padding: '14px',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '14px',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'background 0.2s'
          }}
        >
          {loading
            ? <><FaSync className="animate-spin" /> Predicting...</>
            : 'Run Cost Prediction'}
        </button>
      </form>
    </div>
  );
}
