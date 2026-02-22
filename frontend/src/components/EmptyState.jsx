import React from 'react';

function EmptyState({ icon, title, message }) {
  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '60px 20px',
      color: '#666'
    }}>
      <div style={{ fontSize: '64px', marginBottom: '20px', opacity: 0.5 }}>
        {icon}
      </div>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>{title}</h3>
      <p>{message}</p>
    </div>
  );
}

export default EmptyState;
