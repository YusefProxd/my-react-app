import React from 'react';

function Alert({ message, type = 'info' }) {
  const colors = { success: 'green', error: 'red', warning: 'orange', info: 'blue' };
  return (
    <div style={{ padding: '10px', backgroundColor: colors[type], color: 'white', borderRadius: '5px', margin: '10px 0' }}>
      {message}
    </div>
  );
}

export default Alert;