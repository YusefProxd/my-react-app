import React from 'react';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', maxWidth: '500px' }}>
        {children}
        <button onClick={onClose} style={{ marginTop: '10px', padding: '5px 10px' }}>Cerrar</button>
      </div>
    </div>
  );
}

export default Modal;