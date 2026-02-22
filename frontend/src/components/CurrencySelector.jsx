import React from 'react';
import { CURRENCIES } from '../utils/currency';

function CurrencySelector({ value, onChange, label = "Currency", required = false }) {
  return (
    <div className="form-group">
      <label>
        {label} {required && <span style={{ color: '#dc3545' }}>*</span>}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        style={{ 
          padding: '12px',
          border: '2px solid #e0e0e0',
          borderRadius: '8px',
          fontSize: '14px',
          width: '100%'
        }}
      >
        {Object.entries(CURRENCIES).map(([code, info]) => (
          <option key={code} value={code}>
            {code === 'USD' ? '🇺🇸' : '🇮🇳'} {code} - {info.name} ({info.symbol})
          </option>
        ))}
      </select>
      <small style={{ color: '#666', fontSize: '12px' }}>
        Select currency for pricing
      </small>
    </div>
  );
}

export default CurrencySelector;