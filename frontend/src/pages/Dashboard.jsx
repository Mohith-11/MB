import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import StatsCard from '../components/StatsCard';
import PredictionForm from '../components/PredictionForm';
import PredictionCard from '../components/PredictionCard';
import FeatureChart from '../components/FeatureChart';
import PredictionHistory from '../components/PredictionHistory';
import WhatIfSlider from '../components/WhatIfSlider';
import MaterialCompare from '../components/MaterialCompare';
import { predictCost, getFeatureImportance } from '../services/api';

const DEFAULT_FORM = {
  Component_Type: 'Engine Block',
  Material: 'Steel',
  Weight_kg: 20,
  Manufacturing_Process: 'Casting',
  Machine_Time_hr: 5,
  Labor_Hours: 3,
  Supplier_Rating: 4.5,
  Production_Quantity: 1000,
  Defect_Rate: 2.0,
  Transportation_Cost: 1000,
  Energy_Cost: 800,
  Design_Complexity: 'High',
  Overhead_Cost: 2000
};

const TABS = [
  { id: 'predict', label: 'Prediction' },
  { id: 'whatif',  label: 'What-If Analysis' },
  { id: 'compare', label: 'Material Compare' },
  { id: 'history', label: 'Prediction Log' },
  { id: 'features', label: 'Feature Importance' },
];

export default function Dashboard() {
  const [formData, setFormData]         = useState(DEFAULT_FORM);
  const [predictedCost, setPredicted]   = useState(null);
  const [features, setFeatures]         = useState([]);
  const [history, setHistory]           = useState([]);
  const [loading, setLoading]           = useState(false);
  const [activeTab, setActiveTab]       = useState('predict');
  const [apiError, setApiError]         = useState(false);

  const runPrediction = useCallback(async (data) => {
    setLoading(true);
    setApiError(false);
    try {
      const res = await predictCost(data);
      setPredicted(res.predicted_cost);
      setHistory(prev => [...prev, { ...data, predicted_cost: res.predicted_cost }]);
    } catch {
      setApiError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runPrediction(DEFAULT_FORM);
    getFeatureImportance().then(setFeatures).catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numeric = [
      'Weight_kg','Machine_Time_hr','Labor_Hours','Supplier_Rating',
      'Production_Quantity','Defect_Rate','Transportation_Cost','Energy_Cost','Overhead_Cost'
    ];
    const updated = { ...formData, [name]: numeric.includes(name) ? Number(value) : value };
    setFormData(updated);
  };

  const handleSliderChange = (e) => {
    handleChange(e);
    const { name, value } = e.target;
    const numeric = [
      'Weight_kg','Machine_Time_hr','Labor_Hours','Supplier_Rating',
      'Production_Quantity','Defect_Rate','Transportation_Cost','Energy_Cost','Overhead_Cost'
    ];
    const updated = {
      ...formData,
      [name]: numeric.includes(name) ? Number(value) : value
    };
    runPrediction(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runPrediction(formData);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0b' }}>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-8 pb-16">
        <StatsCard />

        {/* API error banner */}
        {apiError && (
          <div style={{ background: '#1a1a1d', border: '1px solid #555a60', borderRadius: 8 }}
            className="mb-6 px-4 py-3 flex items-center gap-3">
            <span className="text-lg">⚠</span>
            <div>
              <p className="text-sm font-bold" style={{ color: '#c0c5ce' }}>Backend API Unavailable</p>
              <p className="text-xs" style={{ color: '#555a60' }}>
                Make sure FastAPI is running:
                <code className="ml-1 px-2 py-0.5 rounded font-mono"
                  style={{ background: '#0f0f11', color: '#9aa0a8' }}>
                  uvicorn app:app --reload
                </code>
              </p>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 p-1 rounded-xl"
          style={{ background: '#1a1a1d', border: '1px solid #2a2e33', width: 'fit-content' }}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
              style={activeTab === tab.id
                ? { background: '#555a60', color: '#f5f6f7', border: '1px solid #6b7280' }
                : { background: 'transparent', color: '#6b7280', border: '1px solid transparent' }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB: Prediction */}
        {activeTab === 'predict' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
            <div className="lg:col-span-7">
              <PredictionForm
                formData={formData}
                onChange={handleChange}
                onSubmit={handleSubmit}
                loading={loading}
              />
            </div>
            <div className="lg:col-span-5">
              <PredictionCard
                predictedCost={predictedCost}
                formData={formData}
              />
            </div>
          </div>
        )}

        {/* TAB: What-If Analysis */}
        {activeTab === 'whatif' && (
          <div className="animate-fade-in">
            <WhatIfSlider
              formData={formData}
              onChange={handleSliderChange}
            />
          </div>
        )}

        {/* TAB: Material Compare */}
        {activeTab === 'compare' && (
          <div className="animate-fade-in">
            <MaterialCompare formData={formData} />
          </div>
        )}

        {/* TAB: Prediction Log */}
        {activeTab === 'history' && (
          <div className="animate-fade-in">
            <PredictionHistory history={history} />
          </div>
        )}

        {/* TAB: Feature Importance */}
        {activeTab === 'features' && (
          <div className="animate-fade-in">
            <FeatureChart features={features} />
          </div>
        )}
      </main>
    </div>
  );
}
