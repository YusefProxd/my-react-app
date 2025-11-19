import React, { useState } from 'react';

function Accordion({ title, content }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ border: '1px solid #ddd', margin: '10px 0' }}>
      <button onClick={() => setIsOpen(!isOpen)} style={{ width: '100%', padding: '10px', background: 'none', border: 'none', textAlign: 'left' }}>
        {title} {isOpen ? '▼' : '▶'}
      </button>
      {isOpen && <div style={{ padding: '10px' }}>{content}</div>}
    </div>
  );
}

export default Accordion;