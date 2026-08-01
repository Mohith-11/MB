import React from 'react';
import { FaBoxes, FaUserCircle, FaCircle } from 'react-icons/fa';

export default function Navbar() {
  return (
    <header style={{ background: '#0f0f11', borderBottom: '1px solid #2a2e33' }}
      className="sticky top-0 z-50 text-white">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div style={{ background: '#1a1a1d', border: '1px solid #555a60' }}
            className="p-2 rounded-xl">
            <FaBoxes style={{ color: '#c0c5ce' }} className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight" style={{ color: '#f5f6f7' }}>
              PLM Cost Intelligence
            </h1>
            <p className="text-xs" style={{ color: '#6b7280' }}>
              AI-Powered Manufacturing Cost Prediction Engine
            </p>
          </div>
        </div>

        {/* Right badges */}
        <div className="flex items-center space-x-3">
          <div style={{ background: '#1a1a1d', border: '1px solid #2a2e33' }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg">
            <FaCircle className="w-2 h-2 animate-pulse-slow" style={{ color: '#6b7280' }} />
            <span className="text-xs font-medium" style={{ color: '#c0c5ce' }}>Random Forest v1</span>
          </div>

          <div style={{ background: '#1a1a1d', border: '1px solid #3a3e44' }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg">
            <FaUserCircle style={{ color: '#555a60' }} className="w-4 h-4" />
            <span className="text-sm font-semibold" style={{ color: '#f5f6f7' }}>Admin</span>
          </div>
        </div>

      </div>
    </header>
  );
}
