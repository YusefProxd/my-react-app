import React from 'react';

function Spinner() {
  return (
    <div style={{ display: 'inline-block', width: '20px', height: '20px', border: '3px solid #f3f3f3', borderTop: '3px solid #3498db', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
  );
}

// Agrega esto a tu CSS global (index.css): @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

export default Spinner;